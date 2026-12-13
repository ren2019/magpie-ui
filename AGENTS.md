# Magpie UI

## Project language

Use English as the default for the component catalog, UI copy, public docs, and examples. `README.md` is the primary README. Update `README.zh-CN.md` when its content changes and keep the language links in both files.

## Components and documentation

- Public component exports live in `src/index.ts`, page Blocks in `src/blocks/index.ts` and theme helpers in `src/theme/index.ts`. See [Quick start](docs/quick-start.md) for consumer imports and setup and [Releasing](docs/releasing.md) for package checks and publication.
- When changing a public API or example, update its entry in `apps/docs/src/content/` and its runnable example in `apps/docs/src/examples/components/`. The catalog and generated Markdown use those files.
- Run `pnpm typecheck` and `pnpm test` after a component or catalog change. The tests use the production catalog and its generated documentation.

## Agent skills

### Issue tracker

操作工单前，读 `docs/agents/issue-tracker.md` 获取 GitHub 目标和操作方式。

### Issue labels

创建工单、分流、更新标签或选择待执行工单前，先读 `docs/agents/issue-labels.md`。

### Triage labels

处理分流状态时，读 `docs/agents/triage-labels.md` 获取角色映射。

### Domain docs

探索代码或拟定设计前，按 `docs/agents/domain.md` 查阅相关术语和架构决策。
