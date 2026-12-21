# ClickHouse syntax sources and coverage

The reference target is **ClickHouse 26.9.24.8** (self-hosted). Most sources are pinned to the official [`v26.9.24.8-stable` source tree](https://github.com/ClickHouse/ClickHouse/tree/v26.9.24.8-stable), commit `f5723340b68e64722e707f34f084c3097437927c`. The backup/restore reference is pinned separately to the official documentation repository at `89036285e33b88b424ebc397cce3cb70e9c2b5a9`.

This is a statement-oriented SNF library. A source file or CASE describes syntax, not whether a consumer supports or authorizes the operation. Version, object engine, privileges, storage configuration, cluster configuration and experimental-feature settings remain runtime requirements.

## Coverage

- Creation and removal of databases, tables, ordinary views, session-scoped temporary views, materialized views, dictionaries, SQL functions, users, roles, quotas, settings profiles, row policies and named collections.
- Common CREATE TABLE forms: schema, temporary table, AS table, AS SELECT, CLONE and table function; column defaults/materialized/alias/ephemeral expressions, codecs, TTL, skip indexes, constraints, projections, sorting/partition/sampling keys and settings.
- ALTER column/index/constraint/projection/partition/TTL/storage settings and keys, mutations, materialized-view query/refresh changes, database settings, access entities and named collections.
- SELECT clauses and set operations, INSERT values/select/format/function/from infile, UPDATE, DELETE, EXPLAIN, DESCRIBE, EXISTS, SHOW, USE and SET.
- Grants/revokes with optional column lists, role grants, current grants, grant checks, role selection, access-storage moves and EXECUTE AS.
- Rename, exchange, truncate, attach/detach, undrop, optimize, check, query/mutation cancellation, backup/restore, and common SYSTEM cache/reload/replication/distribution/merge/view maintenance commands.

## Source index

Every `.snf` begins with its exact source URL. Related definitions are grouped below; the linked source documents describe the full upstream syntax and its semantic restrictions.

| Definitions | Official source |
| --- | --- |
| [alter/apply-deleted-mask.snf](alter/apply-deleted-mask.snf) | [alter/apply-deleted-mask](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/apply-deleted-mask.mdx) |
| [alter/apply-patches.snf](alter/apply-patches.snf) | [alter/apply-patches](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/apply-patches.mdx) |
| [alter/column.snf](alter/column.snf) | [alter/column](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/column.mdx) |
| [alter/constraint.snf](alter/constraint.snf) | [alter/constraint](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/constraint.mdx) |
| [alter/database.snf](alter/database.snf) | [alter/database-comment](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/database-comment.mdx) |
| [alter/delete.snf](alter/delete.snf) | [alter/delete](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/delete.mdx) |
| [alter/index.snf](alter/index.snf) | [alter/skipping-index](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/skipping-index.mdx) |
| [alter/materialized-view.snf](alter/materialized-view.snf) | [alter/view](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/view.mdx) |
| [alter/named-collection.snf](alter/named-collection.snf) | [alter/named-collection](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/named-collection.mdx) |
| [alter/order-by.snf](alter/order-by.snf) | [alter/order-by](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/order-by.mdx) |
| [alter/partition.snf](alter/partition.snf) | [alter/partition](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/partition.mdx) |
| [alter/projection.snf](alter/projection.snf) | [alter/projection](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/projection.mdx) |
| [alter/quota.snf](alter/quota.snf) | [alter/quota](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/quota.mdx) |
| [alter/role.snf](alter/role.snf) | [alter/role](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/role.mdx) |
| [alter/row-policy.snf](alter/row-policy.snf) | [alter/row-policy](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/row-policy.mdx) |
| [alter/sample-by.snf](alter/sample-by.snf) | [alter/sample-by](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/sample-by.mdx) |
| [alter/settings-profile.snf](alter/settings-profile.snf) | [alter/settings-profile](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/settings-profile.mdx) |
| [alter/table-settings.snf](alter/table-settings.snf) | [alter/setting](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/setting.mdx) |
| [alter/table.snf](alter/table.snf) | [alter/index](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/index.mdx) |
| [alter/ttl.snf](alter/ttl.snf) | [alter/ttl](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/ttl.mdx) |
| [alter/update.snf](alter/update.snf) | [alter/update](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/update.mdx) |
| [alter/user.snf](alter/user.snf) | [alter/user](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/alter/user.mdx) |
| [alter/view.snf](alter/view.snf), [create/materialized-view.snf](create/materialized-view.snf), [create/view.snf](create/view.snf) | [create/view](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/create/view.mdx) |
| [auth/check-grant.snf](auth/check-grant.snf) | [check-grant](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/check-grant.mdx) |
| [auth/execute-as.snf](auth/execute-as.snf) | [execute_as](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/execute_as.mdx) |
| [auth/grant-role.snf](auth/grant-role.snf), [auth/grant.snf](auth/grant.snf) | [grant](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/grant.mdx) |
| [auth/move.snf](auth/move.snf) | [move](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/move.mdx) |
| [auth/revoke-role.snf](auth/revoke-role.snf), [auth/revoke.snf](auth/revoke.snf) | [revoke](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/revoke.mdx) |
| [auth/set-role.snf](auth/set-role.snf) | [set-role](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/set-role.mdx) |
| [create/database.snf](create/database.snf) | [create/database](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/create/database.mdx) |
| [create/dictionary.snf](create/dictionary.snf) | [create/dictionary](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/create/dictionary.mdx) |
| [create/function.snf](create/function.snf) | [create/function](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/create/function.mdx) |
| [create/named-collection.snf](create/named-collection.snf) | [create/named-collection](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/create/named-collection.mdx) |
| [create/quota.snf](create/quota.snf) | [create/quota](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/create/quota.mdx) |
| [create/role.snf](create/role.snf) | [create/role](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/create/role.mdx) |
| [create/row-policy.snf](create/row-policy.snf) | [create/row-policy](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/create/row-policy.mdx) |
| [create/settings-profile.snf](create/settings-profile.snf) | [create/settings-profile](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/create/settings-profile.mdx) |
| [create/table.snf](create/table.snf) | [create/table](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/create/table.mdx) |
| [create/user.snf](create/user.snf) | [create/user](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/create/user.mdx) |
| [drop/database.snf](drop/database.snf), [drop/dictionary.snf](drop/dictionary.snf), [drop/function.snf](drop/function.snf), [drop/materialized-view.snf](drop/materialized-view.snf), [drop/named-collection.snf](drop/named-collection.snf), [drop/quota.snf](drop/quota.snf), [drop/role.snf](drop/role.snf), [drop/row-policy.snf](drop/row-policy.snf), [drop/settings-profile.snf](drop/settings-profile.snf), [drop/table.snf](drop/table.snf), [drop/user.snf](drop/user.snf), [drop/view.snf](drop/view.snf) | [drop](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/drop.mdx) |
| [other/attach.snf](other/attach.snf) | [attach](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/attach.mdx) |
| [other/backup.snf](other/backup.snf), [other/restore.snf](other/restore.snf) | [operations_/backup_restore/_snippets/_syntax](https://github.com/ClickHouse/clickhouse-docs/blob/89036285e33b88b424ebc397cce3cb70e9c2b5a9/docs/operations_/backup_restore/_snippets/_syntax.md) |
| [other/check-table.snf](other/check-table.snf) | [check-table](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/check-table.mdx) |
| [other/detach.snf](other/detach.snf) | [detach](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/detach.mdx) |
| [other/exchange.snf](other/exchange.snf) | [exchange](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/exchange.mdx) |
| [other/kill-mutation.snf](other/kill-mutation.snf), [other/kill-query.snf](other/kill-query.snf) | [kill](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/kill.mdx) |
| [other/optimize-table.snf](other/optimize-table.snf) | [optimize](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/optimize.mdx) |
| [other/rename-database.snf](other/rename-database.snf), [other/rename-dictionary.snf](other/rename-dictionary.snf), [other/rename-table.snf](other/rename-table.snf), [other/rename-view.snf](other/rename-view.snf) | [rename](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/rename.mdx) |
| [other/truncate-all-tables.snf](other/truncate-all-tables.snf), [other/truncate-database.snf](other/truncate-database.snf), [other/truncate-table.snf](other/truncate-table.snf) | [truncate](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/truncate.mdx) |
| [other/undrop.snf](other/undrop.snf) | [undrop](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/undrop.mdx) |
| [query/delete.snf](query/delete.snf) | [delete](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/delete.mdx) |
| [query/describe.snf](query/describe.snf) | [describe-table](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/describe-table.mdx) |
| [query/exists.snf](query/exists.snf) | [exists](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/exists.mdx) |
| [query/explain.snf](query/explain.snf) | [explain](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/explain.mdx) |
| [query/insert.snf](query/insert.snf) | [insert-into](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/insert-into.mdx) |
| [query/select.snf](query/select.snf) | [select/index](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/select/index.mdx) |
| [query/set.snf](query/set.snf) | [set](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/set.mdx) |
| [query/show.snf](query/show.snf) | [show](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/show.mdx) |
| [query/update.snf](query/update.snf) | [update](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/update.mdx) |
| [query/use.snf](query/use.snf) | [use](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/use.mdx) |
| [system/cache.snf](system/cache.snf), [system/distributed.snf](system/distributed.snf), [system/merges.snf](system/merges.snf), [system/reload.snf](system/reload.snf), [system/replica.snf](system/replica.snf), [system/view.snf](system/view.snf) | [system](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/docs/reference/statements/system.mdx) |

## Syntax decisions and corrections

- The first CASE in the original operation definitions is `NORMAL`, except for the existing `alter/table` cases. Their original first ASTs and UIDs are preserved; `test/operation-defaults.json` records the compatibility contract. Added CASEs are independent syntax choices.
- Ordinary persistent views are changed using `CREATE OR REPLACE VIEW`. `ALTER TABLE ... MODIFY QUERY` is modeled under materialized views only; it is not a general ordinary-view rewrite operation. Temporary views are session-scoped; their syntax entries do not add Studio operations.
- Quota counters use the accepted keyword spelling (`QUERY SELECTS`, `RESULT ROWS`, etc.). Upstream also documents lowercase underscored identifiers, which must remain lowercase. The distinction is visible in the official [quota parser](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/src/Parsers/Access/ParserCreateQuotaQuery.cpp) and [quota keyword definitions](https://github.com/ClickHouse/ClickHouse/blob/v26.9.24.8-stable/src/Access/Common/QuotaDefs.cpp).
- `SHOW SETTINGS` requires LIKE/ILIKE. `SHOW CREATE FUNCTION name` is not accepted by the target parser; function definitions can be read through `system.functions`. SYSTEM view-refresh commands and format-schema cache clearing do not receive a blanket `ON CLUSTER` clause.
- Setting constraints require at least a value, limit or writability modifier. Refresh offsets must be smaller than their period. SELECT `WITH TIES` requires ORDER BY. Column grants require an applicable object scope. These semantic dependencies are reflected in validation samples where appropriate.
- Authentication validity uses an SQL interval expression (`VALID FOR INTERVAL ...`). Refresh scheduling uses a period (`EVERY 1 MINUTE`). These are different grammar contexts.

## Deliberate limits

This library is **not a complete ClickHouse parser or semantic validator**, and does not claim every optional-clause combination is legal. Statements may depend on features or engines unavailable in a particular deployment.

- Identifiers, data types, scalar expressions, engine expressions, table functions, window specifications and nested SELECT bodies remain SQL leaves. For example `engine` can contain `ReplicatedMergeTree(...)`, and `backup_location` can contain `Disk(...)`, `File(...)`, `S3(...)` or `AzureBlobStorage(...)`. These leaves represent bounded SQL constructs, not a catch-all arbitrary statement. Their internal function/type/engine argument grammars are not expanded here.
- General SELECT covers common clauses, including `FINAL`/`SAMPLE` on the main source, named windows and `LIMIT BY`. JOIN-side modifiers remain part of the SQL fragment supplied by the caller. Set operations without an explicit quantifier depend on the corresponding default-mode setting. Recursive CTE internals, newer LIMIT AFTER/UNTIL forms, interpolation, all SQL-standard FETCH forms, and combinations of advanced window/grouping features are not individually modeled.
- Refreshable materialized view templates describe dependency-only refreshes, settings and `APPEND INCREMENTAL` on creation; they do not validate source, engine or dependency requirements. `MODIFY REFRESH` does not switch append or incremental mode.
- `INSERT ... FROM INFILE` requires a client that supports reading local files. Its template does not imply availability over HTTP or in the Studio Query Console.
- Dictionary creation includes common ClickHouse, HTTP and file sources and flat/hashed layouts. Cache/range layouts, all source connectors, named-source argument overrides, invalidation and incremental update options are not modeled.
- SQL UDF creation is covered; executable UDF server configuration is not. Multi-method authentication, per-authentication grants and every external authentication parameter are not modeled. The newest per-normalized-hash quota limit and IP-prefix quota-key options are not individually modeled. Quota/profile/policy syntax does not enforce business rules between values.
- Deprecated LIVE/WINDOW VIEW syntax, workload/resource objects, masking policies, handler definitions, temporary access tokens, experimental transactions and the full set of server lifecycle/listener SYSTEM commands are intentionally outside this version of the library. BACKUP/RESTORE storage backends and credentials must be configured by the caller.
- ALTER sources expose common actions as separate CASEs; arbitrary mixed multi-action ALTER statements are not a catch-all freeform field. Type-specific column statistics and every specialized projection/index/storage option are not yet modeled.
- Additional CASEs can describe forms outside the original operation defaults without changing their AST/UID contract.

## Verification scope

`test/verify.mjs` compiles every CASE and generates representative samples for every optional and enumeration branch, including their required ancestors. It verifies the original operation AST/UID digests. With `--live`, the same generated SQL is submitted as `EXPLAIN AST` to the target server; it does not execute DDL, DML, access changes, backups or SYSTEM actions. Samples choose valid scalar values and known semantic dependencies such as ORDER BY for WITH TIES.

This checks syntax, not a Cartesian product of clauses, cross-object dependencies, deployment permissions, asynchronous mutation completion or storage-engine behavior.

Historical baseline (2026-10-23): **88 source files, 235 CASE/implicit entries and 1,275 representative branch samples** passed strict SNF compilation and `EXPLAIN AST` against ClickHouse 26.9.24.8. The 28 original operation AST/UID digests also matched. These figures describe that run, not subsequent revisions.
