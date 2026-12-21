import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import console from 'node:console';
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

// Resolve the compiler at runtime so this standalone source repository does not
// pull Studio's tool sources into the definitions project's TypeScript rootDir.
const compilerRoot = new URL('../../../tool/src/', import.meta.url);
const { parseSNF } = await import(new URL('parse.ts', compilerRoot).href);
const { compileSNFUID } = await import(new URL('uid-ddl/core.ts', compilerRoot).href);
const { NodeType } = await import(new URL('ddl.ts', compilerRoot).href);

const root = path.resolve(import.meta.dirname, '..');
const live = process.argv.includes('--live');
const filter = process.argv.find((arg) => arg.startsWith('--filter='))?.slice(9);
const config = live ? JSON.parse(await readFile(process.env.CLICKHOUSE_TEST_CONFIG_FILE, 'utf8')) : undefined;
const defaults = JSON.parse(await readFile(new URL('operation-defaults.json', import.meta.url), 'utf8'));
const sourceIndex = await readFile(new URL('../SOURCES.md', import.meta.url), 'utf8');
const files = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries
    .filter((entry) => !entry.name.startsWith('.') && !['script', 'test'].includes(entry.name))
    .map((entry) => entry.isDirectory() ? files(path.join(directory, entry.name)) : (entry.name.endsWith('.snf') ? [path.join(directory, entry.name)] : [])));
  return nested.flat();
};

const sample = (name) => {
  if (/statement|query$/.test(name)) return 'SELECT 1';
  if (name === 'datatype') return 'UInt64';
  if (name === 'engine') return 'MergeTree';
  if (name === 'backup_location') return 'File(\'snf-syntax.zip\')';
  if (name === 'auth_type') return 'sha256_password';
  if (name === 'index_type') return 'minmax';
  if (name === 'table_function') return 'numbers(1)';
  if (name === 'codec') return 'ZSTD';
  if (name === 'format_name') return 'TabSeparated';
  if (name === 'scope') return 'snf_sample.snf_sample';
  if (name === 'privilege_name') return 'SELECT';
  if (name === 'offset_expression') return '1 SECOND';
  if (['interval_expression', 'randomize_expression'].includes(name)) return '1 MINUTE';
  if (name === 'window_expression') return 'ORDER BY 1';
  if (name === 'from_expression') return 'snf_sample';
  if (name === 'sample_ratio_expression') return '1/10';
  if (name === 'sample_offset_expression') return '1/5';
  if (name === 'file_name') return 'snf-sample.tsv';
  if (name === 'compression') return 'gzip';
  if (name === 'deduplicate_expression') return 'id';
  if (name === 'uuid') return '00000000-0000-4000-8000-000000000001';
  if (/^(?:duration|maximum|granularity|count|limit_count|limit_by|by_offset_count|offset_count|lifetime_min|lifetime_max|port|secure)$/.test(name)) return '1';
  if (/expression|condition/.test(name)) return '1';
  if (name === 'definer') return 'CURRENT_USER';
  if (name === 'security') return 'INVOKER';
  if (name === 'setting_name' || name === 'variable') return 'max_threads';
  if (name === 'refresh_setting_name') return 'refresh_retries';
  if (/^(?:value|min_value|max_value|data|fill_from|fill_to|fill_step)$/.test(name)) return '1';
  if (name === 'colname' || name === 'primary_key') return 'id';
  if (name === 'valid_until') return '2030-01-01 00:00:00';
  if (name === 'address') return '127.0.0.1';
  if (name === 'scheme') return 'Basic';
  if (name === 'subject_alt_name') return 'DNS:example.com';
  return 'snf_sample';
};
const nodeText = (node) => [node.content ?? '', ...(node.children ?? []).map(nodeText)].join(' ').trim();
const walkNodes = (node) => [node, ...(node.children ?? []).flatMap(walkNodes)];

const valuesFor = (node, decisions, values = {}) => {
  if (node.type === NodeType.OPTIONAL) {
    values[node.uid] = decisions[node.uid] === true;
    if (!values[node.uid]) return values;
  }
  if (node.type === NodeType.ENUM) {
    const selected = node.children.find((child) => child.uid === decisions[node.uid]) ?? node.children.at(0);
    values[node.uid] = selected.uid;
    return valuesFor(selected, decisions, values);
  }
  if (node.type === NodeType.LOOP) {
    const row = {};
    for (const child of node.children ?? []) valuesFor(child, decisions, row);
    values[node.uid] = [row];
    return values;
  }
  if ([NodeType.STATEMENT, NodeType.VARIABLE].includes(node.type)) values[node.uid] = sample(node.content);
  for (const child of node.children ?? []) valuesFor(child, decisions, values);
  return values;
};
// Exercise each optional clause and each enum branch with its ancestors enabled.
// This is branch coverage, not the Cartesian product of independent SQL clauses.
const variantsFor = (node, ancestors = {}, output = [{}]) => {
  if (node.type === NodeType.OPTIONAL) {
    ancestors = { ...ancestors, [node.uid]: true };
    output.push(ancestors);
  }
  if (node.type === NodeType.ENUM) {
    for (const branch of node.children) {
      const choices = { ...ancestors, [node.uid]: branch.uid };
      output.push(choices);
      variantsFor(branch, choices, output);
    }
    return output;
  }
  for (const child of node.children ?? []) variantsFor(child, ancestors, output);
  return output;
};
const failures = [];
const samples = [];
let cases = 0;
let preserved = 0;
for (const file of await files(root)) {
  const relative = path.relative(root, file);
  if (filter && !relative.includes(filter)) continue;
  try {
    const source = await readFile(file, 'utf8');
    assert.match(source, /^# https:\/\/(?:clickhouse\.com\/docs\/|github\.com\/ClickHouse\/(?:ClickHouse|clickhouse-docs)\/blob\/)/);
    assert.ok(sourceIndex.includes(`[${relative}](${relative})`), `${relative}: missing source-index entry`);
    assert.ok(sourceIndex.includes(source.split('\n', 1)[0].slice(2)), `${relative}: missing official source link`);
    const document = parseSNF(source);
    assert.ok(document.entries.length > 0, relative);
    if (defaults[relative]) {
      const digest = createHash('sha256').update(JSON.stringify(document.entries[0].ast)).digest('hex');
      assert.equal(digest, defaults[relative], `${relative}: original operation AST/UID contract changed`);
      preserved++;
    }
    for (const entry of document.entries) {
      const label = `${relative}:${entry.name ?? 'DEFAULT'}`;
      const unique = new Set();
      for (const choices of variantsFor(entry.ast)) {
        if (relative === 'query/select.snf') {
          const optionals = walkNodes(entry.ast).filter((node) => node.type === NodeType.OPTIONAL);
          if (optionals.some((node) => choices[node.uid] && nodeText(node).replaceAll(/\s+/g, ' ') === 'WITH TIES')) {
            const order = optionals.find((node) => nodeText(node).replaceAll(/\s+/g, ' ').startsWith('ORDER BY'));
            choices[order.uid] = true;
          }
        }
        const sql = compileSNFUID(document, valuesFor(entry.ast, choices), { case: entry.name, mode: 'strict' });
        assert.equal(typeof sql, 'string', label);
        assert.ok(sql.trim(), label);
        assert.doesNotMatch(sql, /__[a-z_]+__/, label);
        if (!unique.has(sql)) samples.push({ label, sql });
        unique.add(sql);
      }
      cases++;
    }
  }
  catch (error) { failures.push(`${relative}: ${error instanceof Error ? error.message : String(error)}`); }
}
if (!filter) assert.equal(preserved, Object.keys(defaults).length, 'An original operation definition is missing');
let passed = 0;
if (live) {
  let next = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (next < samples.length) {
      const { label, sql } = samples[next++];
      try {
        // EXPLAIN AST parses the generated statement without executing DDL/DML/SYSTEM.
        const url = new URL(`${config.sslmode === 'disable' ? 'http' : 'https'}://${config.host}:${config.port}/`);
        url.searchParams.set('database', config.database);
        url.searchParams.set('default_format', 'JSON');
        const response = await globalThis.fetch(url, { method: 'POST', headers: { Authorization: `Basic ${Buffer.from(`${config.user}:${config.password}`).toString('base64')}` }, body: `EXPLAIN AST ${sql}`, signal: AbortSignal.timeout(30000) });
        const text = await response.text();
        if (!response.ok || !text.trim().startsWith('{')) throw new Error(text.slice(0, 300));
        passed++;
      }
      catch (error) { failures.push(`${label}: ${error instanceof Error ? error.message : String(error)}\nSQL: ${sql}`); }
    }
  }));
}
console.log(`Strict SNF compilation: ${cases} cases, ${samples.length} branch samples; ${preserved} operation defaults preserved`);
if (live) console.log(`Real ClickHouse EXPLAIN AST: ${passed}/${samples.length} branch samples passed`);
for (const failure of failures) console.error(failure);
if (process.env.CLICKHOUSE_SNF_REPORT_FILE) await writeFile(process.env.CLICKHOUSE_SNF_REPORT_FILE, JSON.stringify({ cases, samples: samples.length, preserved, live, passed, failures }, null, 2));
assert.equal(failures.length, 0, `${failures.length} definition checks failed`);
