# ClickHouse SNF definitions

A statement-oriented ClickHouse syntax library, published by Breeze Studio's unified SNF site at `/clickhouse`. The reference and validation target is **ClickHouse 26.9.24.8**. See [SOURCES.md](SOURCES.md) for exact official references, coverage, syntax decisions and explicit gaps.

The library includes object DDL, access control, SELECT/DML, metadata queries, table mutations, maintenance, backups and common SYSTEM commands. Studio exposes a smaller, explicitly allowed subset of these definitions; publishing a source or CASE does not enable that operation in the product.

## Layout and compatibility

- `create/`, `alter/`, `drop/`: object definitions and changes.
- `auth/`: grants, roles, access-storage moves and privilege checks.
- `query/`: query and data statements.
- `other/`, `system/`: maintenance and administration.
- `test/`: source compilation, representative branch syntax checks and the original operation AST/UID compatibility fixtures.

One physical statement family lives in one file. Different supported forms use CASEs. The original Studio operation CASE is first (`NORMAL`, or the existing `alter/table` actions); additional forms remain independently selectable. The Runner must allow a CASE explicitly. Names, types, engine parameters and SQL expressions remain typed-by-context leaves, not a full SQL expression parser.

Do not edit generated `*.snf.json` files. The Studio publishing project generates them beside the sources and writes the site to `snf/definitions/dist/clickhouse/`.

## Generate and validate

Run from the Studio repository root with its pinned Node/pnpm versions and initialized submodules:

```sh
pnpm --filter @breeze/snf-definitions run init
pnpm --filter @breeze/snf-definitions run build
pnpm exec tsx snf/definitions/clickhouse/test/verify.mjs
```

The source test parses every file, strictly compiles every CASE and representative optional/enum branches, and checks that the first AST/UID contract of the original 28 operation files has not changed. It loads the workspace SNF compiler at runtime; no generated JSON is used as the validation source.

For an explicit remote syntax check, point `CLICKHOUSE_TEST_CONFIG_FILE` to a private JSON file containing `host`, `port`, `database`, `user`, `password` and `sslmode` (`disable` for HTTP; other values use HTTPS):

```sh
CLICKHOUSE_TEST_CONFIG_FILE=/private/path/clickhouse-test.json \
  pnpm exec tsx snf/definitions/clickhouse/test/verify.mjs --live
```

`--live` submits generated statements only through `EXPLAIN AST` and does not execute their DDL/DML/SYSTEM actions. `--filter=relative/path` narrows the checked sources. `CLICKHOUSE_SNF_REPORT_FILE` optionally saves counts and failure details. Keep connection files and reports with environment details outside this repository.

Syntax verification does not establish permissions, engine compatibility, external-storage availability or execution success. Studio's real-database acceptance suite separately covers its supported create/alter/drop, preview/execute, query and data flows.
