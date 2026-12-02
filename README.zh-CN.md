# Magpie UI

**为桌面风格工作台打造的 React 组件库。** 用紧凑的控件搭建设置页、数据视图和 AI 执行界面。用户可以随时切换浅色和深色、自定义强调色，整套界面一起更新。

[试试组件目录](#运行组件目录) · [接入 React 项目](docs/quick-start.md) · [English](README.md)

![Magpie UI 的深色外观设置页。左侧是组件导航，右侧可调整颜色模式、强调色、字体和减少动画选项](docs/screenshots/appearance.png)

## 运行组件目录

在仓库目录中使用 Node.js 22.12 或更高版本和 pnpm 10。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开 Vite 输出的网址。进入 **Appearance**，切换 **Light** 和 **Dark**，再挑一个强调色。组件目录和预览会一起更新。刷新页面后，你的设置仍然有效。

## 试试这些组件

目录包含 66 个组件和 79 个可运行示例。每页都有导入语句、交互预览和 API 参考。展开 **View code** 后可以复制刚试过的示例，侧栏的 **Agent docs** 提供同一套 Markdown 文档。

### 筛选后保留选中的记录

在侧栏搜索 **Data Table**。选中 **Atlas**，输入 **Studio** 筛选，再清除筛选。Atlas 仍然选中。表格还支持排序和分页，选中状态跟随记录 ID。

![浅色 Data Table 示例，显示两个选中的项目、搜索框和分页控件](docs/screenshots/data-table.png)

### 查看 AI 任务进度

打开 **Trace**，展开失败步骤看详情，再点 **Retry archive** 查看状态更新。可以搭配 `CodeBlock` 显示输出，用 `MessageScroller` 和 `Attachment` 组织对话与文件，在任务需要补充信息时用 `Questionnaire` 提问。

![深色 Trace 示例，显示已完成、失败和排队中的步骤，失败详情已展开，下方有重试按钮](docs/screenshots/trace.png)

## 接入 React 项目

在 React 19 项目里安装预览版压缩包，并导入一次样式。用 Magpie 的主题方法在首屏渲染前应用偏好。数据、回调和保存方式由接入项目决定。 [快速开始（英文）](docs/quick-start.md) · [软件包和主题接口](docs/adr/0001-react-package-and-host-theming.md)

## 项目状态

当前代码包含组件目录和外观设置示例。Settings、Dashboard、Kanban 等页面模板由 #4 跟进，独立的 Taskcafe 前端将在 #5 验证接入。项目许可证和 npm 发布待定。 [页面模板](https://github.com/ren2019/magpie-ui/issues/4) · [接入原型](https://github.com/ren2019/magpie-ui/issues/5) · [项目交接文档](https://github.com/ren2019/magpie-ui/blob/main/HANDOFF.md)

## 致谢

Magpie UI 的桌面风格和主题源自 Magpie，组件命名沿用 shadcn/ui 目录。 [Magpie v0.1.4838](https://github.com/yetone/magpie/tree/v0.1.4838) · [上游 MIT 许可声明](LICENSES/Magpie-MIT.txt) · [shadcn/ui 组件目录](https://ui.shadcn.com/docs/components#all-components)
