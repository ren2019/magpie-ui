# Magpie UI

**清亮的桌面应用风格，用在 Web 上。**

Magpie UI 把 yetone 创作的 Magpie 桌面应用风格带到设置页、项目表格和 AI 工作台。细边框和柔和的灰色把内容分得清楚，控件排得紧凑，亮色用来标出选中的项目和主要按钮。 [Magpie 原项目](https://github.com/yetone/magpie) · [作者 yetone](https://github.com/yetone)

[试试组件目录](#运行组件目录) · [接入 React 项目](docs/quick-start.md) · [English](README.md)

## 接入 React 项目

在 React 19 项目目录，用 npm 或 pnpm 安装 [`@magpie-ui/react`](https://www.npmjs.com/package/@magpie-ui/react)。

```sh
npm install @magpie-ui/react
# 或者
pnpm add @magpie-ui/react
```

在项目入口导入一次 `@magpie-ui/react/styles.css`，并用 Magpie 的主题方法在首屏渲染前应用偏好。数据、回调和保存方式由接入项目决定。 [快速开始（英文）](docs/quick-start.md) · [软件包和主题接口](docs/adr/0001-react-package-and-host-theming.md)

![浅色 Data Table 示例，显示两个选中的项目、搜索框和分页控件](docs/screenshots/data-table.png)

在组件目录里切换浅色和深色，再挑一个喜欢的强调色。主要按钮和复选框会一起换色。

![Magpie UI 的深色外观设置页。左侧是组件导航，右侧可调整颜色模式、强调色、字体和减少动画选项](docs/screenshots/appearance.png)

## 和常见组件库对比

| 项目 | 设计起点 |
| --- | --- |
| **Magpie UI** | 桌面应用风格。控件紧凑，边框细，各处用统一的强调色。适合设置面板、项目表格，也能逐步展示 AI 任务的进展。 |
| shadcn/ui | 默认样式简洁，组件的细节可以按自己的需要改。 [shadcn/ui 简介](https://ui.shadcn.com/docs) |
| Ant Design | 面向企业应用，提供表单、表格等常用界面的设计参考。 [Ant Design 概览](https://ant.design/docs/spec/overview/) |
| Material UI | 延续 Google 的 Material Design 风格，按钮、菜单和对话框都有一套统一的样式。 [Material UI 概览](https://mui.com/material-ui/getting-started/) |

## 运行组件目录

在仓库目录中使用 Node.js 22.12 或更高版本和 pnpm 10。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开 Vite 输出的网址。进入 **Appearance**，切换 **Light** 和 **Dark**，再挑一个强调色。组件目录和预览会一起更新。刷新页面后，你的设置仍然有效。

## 从页面模板开始

打开组件目录中的 **Blocks**，试用 11 个页面模板。在 **Table / Cards / Board** 中选中任务，设置筛选条件，再切换视图。选中项和筛选条件都会保留。通过 **View code** 复制运行中的示例，替换数据和回调。数据保存和业务规则由接入项目决定。

```tsx
import { SettingsBlock, KanbanBlock, RecordViewsBlock } from "@magpie-ui/react/blocks";
```

## 试试这些组件

目录包含 66 个组件和 79 个可运行示例。每页都有导入语句、交互预览和 API 参考。展开 **View code** 后可以复制刚试过的示例，侧栏的 **Agent docs** 提供同一套 Markdown 文档。

### 筛选后保留选中的记录

在侧栏搜索 **Data Table**。选中 **Atlas**，输入 **Studio** 筛选，再清除筛选。Atlas 仍然选中。表格还支持排序和分页，选中状态跟随记录 ID。

### 查看 AI 任务进度

打开 **Trace**，展开失败步骤看详情，再点 **Retry archive** 查看状态更新。可以搭配 `CodeBlock` 显示输出，用 `MessageScroller` 和 `Attachment` 组织对话与文件，在任务需要补充信息时用 `Questionnaire` 提问。

![深色 Trace 示例，显示已完成、失败和排队中的步骤，失败详情已展开，下方有重试按钮](docs/screenshots/trace.png)

## 项目状态

当前代码包含组件目录、外观设置示例和独立看板原型。原型用打包后的 React 组件验证卡片移动和编辑。Magpie UI 采用 MIT 许可证。 [页面模板](https://github.com/ren2019/magpie-ui/issues/4) · [接入原型](examples/taskcafe/) · [许可证](LICENSE)

## 参与贡献

[报告问题或提出建议](https://github.com/ren2019/magpie-ui/issues/new/choose) · [提交 Pull Request](CONTRIBUTING.md) · [私密报告安全漏洞](https://github.com/ren2019/magpie-ui/security/advisories/new)

## 致谢

感谢 yetone 和 Magpie 贡献者设计并实现了原版桌面界面。Magpie UI 的浅色、深色配色和强调色源自 Magpie v0.1.4838。 [Magpie 原项目](https://github.com/yetone/magpie) · [作者 yetone](https://github.com/yetone) · [Magpie v0.1.4838](https://github.com/yetone/magpie/tree/v0.1.4838) · [上游 MIT 许可声明](LICENSES/Magpie-MIT.txt)

组件命名沿用 shadcn/ui 目录。 [shadcn/ui 组件目录](https://ui.shadcn.com/docs/components#all-components)
