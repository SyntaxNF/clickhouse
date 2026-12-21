# ClickHouse SNF

本仓库维护 ClickHouse 的 SNF（Syntax Normal Form）语法定义。`.snf` 源文件按 SQL 语句组织，可供阅读，也可编译后用于语法编辑器和 SQL 生成器。

## 版本基线与覆盖范围

参考与验证目标为 ClickHouse 26.9.24.8。每个 `.snf` 文件首行记录官方来源；固定版本、语句覆盖范围和已知缺口见 [SOURCES.md](SOURCES.md)。

存在模板不代表覆盖该语句的所有变体，也不代表 [Winds Studio](https://cnb.cool/winds/studio) 已开放对应操作。

## 目录

- `create/`、`alter/`、`drop/`：数据库对象的创建、修改与删除。
- `auth/`：角色、授权、访问存储迁移与权限检查。
- `query/`：查询与数据操作。
- `other/`、`system/`：维护、备份与管理命令。
- `test/`：源模板编译、分支语法与 AST/UID 兼容性检查。

## 使用

使用 [snf-parser](https://github.com/SyntaxNF/parser) 读取 `.snf` 文件，选择顶层入口，再由消费方提供标识符、表达式、类型和语句体等输入。SNF 记号、定义指令与 AST 接口统一见 [parser 使用说明](https://github.com/SyntaxNF/parser#使用)和 [SNF 参考](https://github.com/SyntaxNF/parser/blob/main/docs/snf-reference.md)。

同一语句的变体使用 `CASE`。版本判断、操作映射、分支限制、输入处理、权限与执行均由消费方负责。Studio 通过 Git 子模块引用本仓库，在集成工作区编译和发布 `.snf.json`。

生成器应遵循 [parser 的生成约定](https://github.com/SyntaxNF/parser/blob/main/docs/snf-reference.md#生成时的分组间隔)，并清理模板结构产生的 SQL 圆括号内尾逗号，保留调用方提供的输入文本。

## 方言输入约定

- 标识符、类型、引擎表达式和嵌套查询等作为相应 SQL 上下文中的完整片段传入，不展开其内部语法。
- 配额计数器、刷新周期、认证有效期等按各自的语法输入，不复用别的语句中的拼写或间隔形式。细节见 [SOURCES.md](SOURCES.md#syntax-decisions-and-corrections)。

## 维护与检查

定义文件放入对应语句目录，文件名使用小写和连字符；首行保留官方来源并同步 [来源索引](SOURCES.md#source-index)，不手工修改或提交生成的 `*.snf.json`。已有操作的首分支具有 AST/UID 兼容性约束；新增语法分支不要打乱已有入口。

[验证脚本](test/verify.mjs)依赖 Studio 集成工作区的 SNF 编译器，不读取生成 JSON。从 Studio 根目录安装依赖后，可按需运行 `node snf/definitions/clickhouse/test/verify.mjs`。它解析源模板，严格编译各 `CASE` 和有代表性的可选项、枚举分支，并检查原有 28 个操作模板的首个分支 AST/UID 是否保持兼容。

可选的 `--live` 模式通过 `EXPLAIN AST` 进行远程语法检查，不执行被检查的 DDL、DML 或 SYSTEM 操作，也不能验证权限、引擎配置或实际执行结果。集成工作区负责记录运行命令和连接配置。
