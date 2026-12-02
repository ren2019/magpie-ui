# Issue tracker

工单和规格放在 `https://github.com` 的 `ren2019/magpie-ui` GitHub Issues。

每次通过 CLI 或 API 操作前，读取同目录的 `issue-tracker.json`，确认版本为 `1`、类型为 `github`、实例为有效的 HTTPS 地址、项目为完整的 `owner/repo`，并核对本页的目标。用声明中的主机和项目显式指定仓库。若两处声明不一致，先请维护者确认目标。

## 工单操作

以下示例以当前声明的目标设置 `tracker_repo=github.com/ren2019/magpie-ui`，再执行对应命令。`<number>` 等占位符需替换为实际值。

| 操作 | 命令 |
| --- | --- |
| 发布工单或规格 | `gh issue create --repo "$tracker_repo" --title "<title>" --body-file <file>` |
| 读取工单和评论 | `gh issue view --repo "$tracker_repo" <number> --json number,title,body,state,labels,comments,assignees,blockedBy` |
| 查询队列 | `gh issue list --repo "$tracker_repo" --state open --json number,title,labels,assignees`，按需用 `--label` 筛选。 |
| 添加子工单 | `gh issue edit --repo "$tracker_repo" <parent> --add-sub-issue <child>` |
| 记录阻塞关系 | `gh issue edit --repo "$tracker_repo" <child> --add-blocked-by <blocker>` |
| 留言 | `gh issue comment --repo "$tracker_repo" <number> --body-file <file>` |
| 更新标签 | `gh issue edit --repo "$tracker_repo" <number> --add-label "<label>" --remove-label "<old-label>"`，按需使用对应选项。 |
| 关闭工单 | 先留言说明原因，再执行 `gh issue close --repo "$tracker_repo" <number>`。 |

用 GitHub 原生子工单和阻塞关系记录依赖。查询待执行工单时，检查 `blockedBy`，所有阻塞工单关闭后才视为解除阻塞。若当前工具无法读取或写入原生关系，在工单正文开头用 `Part of #<parent>` 或 `Blocked by: #<number>` 记录可核对的关系。

使用 `gh api` 时显式传入 `--hostname github.com`，并使用 `repos/ren2019/magpie-ui/...` 路径。处理已有工单时使用 `triage-tickets`。

## Pull requests as a triage surface

**PRs as a request surface: no.**
