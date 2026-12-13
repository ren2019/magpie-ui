# Magpie UI 交接

## 目标

在独立仓库里，把 Magpie 的外观、图标、通用控件和页面模板做成可供其他项目接入的 UI 组件库。保持桌面应用风格，并完整实现运行时换色。用户明确要求以 **shadcn/ui 的官方 Components 为完整性基线，沿用已有组件名称**。整页组合使用 **Blocks**，包括分栏设置页、数据表、看板和同一数据的多视图切换。

项目采用 React 19、TypeScript 和 MIT 许可证，通过 npm 分发 [`@magpie-ui/react`](https://www.npmjs.com/package/@magpie-ui/react)。组件目录包含 66 个组件和 11 个 Blocks。页面模板从 `@magpie-ui/react/blocks` 导入。接入方式见[快速开始](docs/quick-start.md)，维护者发布流程见[发布指南](docs/releasing.md)。

下表保留最初的上游源码盘点，记录设计参考和范围划分。当前实现及交互示例见[组件目录源码](apps/docs/src/examples/components/)。

## 固定参考

- 上游 [Magpie v0.1.4838](https://github.com/yetone/magpie/tree/v0.1.4838) 对应提交 `23b7403578edfe88619057a61e7ec54e4b6ac528`。桌面和 Web 共用原生 HTML、CSS、JS，Go 内嵌资源并提供 API，Wails v3 承载桌面窗口和托盘。项目的可复用组件和模板应有独立的数据与宿主接口。 [架构说明](https://github.com/yetone/magpie/blob/v0.1.4838/docs/subsystems/gui-shell.md#L1-L21)
- 对标 [shadcn/ui Components](https://ui.shadcn.com/docs/components#all-components)、[Blocks](https://ui.shadcn.com/blocks) 和 [Theming](https://ui.shadcn.com/docs/theming)。下表保留交接时盘点的 66 项，后续目录变化单独确认，便于追踪范围。
- 复用源码时保留 [Magpie 上游 MIT 版权和许可声明](https://github.com/yetone/magpie/blob/v0.1.4838/LICENSE)。通用线条图标和供应商、模型、Agent 的品牌图标分别整理。许多品牌 SVG 来自 Lobe Icons，逐项保留来源并复核素材的再分发条件。 [Magpie 图标目录](https://github.com/yetone/magpie/tree/v0.1.4838/internal/gui/assets/icons) · [Lobe Icons 静态 SVG](https://github.com/lobehub/lobe-icons/tree/master/packages/static-svg/icons)

## Components

「有对应」指找到了可提炼的实现。「相近」指有功能参考或专用实现，需要补通用组件交互。「待补」列本次盘点未找到明确对应的组件。三列共 66 项。

| 分类 | 有对应 · 33 | 相近 · 19 | 待补 · 14 |
|---|---|---|---|
| 基础 | Button、Badge、Card、Item、Label、Separator、Typography | Button Group、Avatar | Kbd |
| 表单 | Input、Textarea、Field、Checkbox、Switch、Slider、Radio Group、Select、Toggle | Combobox、Input Group、Toggle Group、Date Picker | Calendar、Input OTP、Native Select |
| 导航与菜单 | Breadcrumb、Sidebar、Tabs、Collapsible、Dropdown Menu | Accordion、Command、Navigation Menu | Context Menu、Menubar |
| 弹层 | Alert Dialog、Dialog、Popover、Tooltip | Hover Card、Sheet | Drawer |
| 反馈 | Alert、Empty、Progress、Skeleton、Spinner | Toast | |
| 数据 | Table、Data Table、Chart | Pagination | |
| 布局 | | Resizable、Scroll Area、Aspect Ratio | Carousel、Direction |
| 内容 | | Code Block、Message、Trace | Attachment、Bubble、Marker、Message Scroller、Questionnaire |

从共享的 `ctx.ui` 开始，它已有 Button、Switch、Menu、设置行和按 schema 生成的表单。继续复核通用 SVG、分段控件、菜单、确认框和编辑弹层。Data Table 用额度表与请求明细做交互参考，Date Picker 的现有参考是原生日期输入。 [ctx.ui](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/kernel.js#L127-L223) · [app.js](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/app.js) · [额度表](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/quotatable.js) · [日期输入](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/keybalance.js#L89-L104)

## Theming

- 对齐 shadcn 的语义变量，例如 `background`、`foreground`、`primary`、`border`、`ring`、`sidebar`。保留系统字体、低饱和背景、细边线、轻阴影和一致的线条图标。 [Magpie 样式](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/app.css#L1-L135)
- 支持浅色、深色、跟随系统，以及预设和自定义强调色。行为需包括首屏应用、跨组件联动、偏好存储接口，以及主题变化后的可读性。原配色逻辑在 Go 里生成 CSS 变量，设置和背景图走产品 API。把颜色计算、界面控件和持久化拆开。保留可选字体、背景图、色觉友好图表和减少动画。 [外观交互](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/appearance.js) · [配色算法](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/appearance.go) · [首屏主题](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/theme.js)

## Blocks

| 模板 | 参考与范围 |
|---|---|
| Dashboard | 从 Usage 的总览、请求、会话、上下文四个视图提炼指标、图表、筛选和明细。 [Usage](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/plugins/usage/client.js) |
| Sidebar | 响应式侧栏、分组、二级导航、宽度调整和移动端标签栏。紧凑面板可参考托盘。 [页面入口](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/index.html#L43-L149) |
| Settings | 左侧分类、右侧表单、搜索、记忆分栏和 URL 直达。另提供可运行的 Appearance Settings 示例。 [设置切换](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/app.js#L20136-L20175) |
| Data Table | 表格与工具栏、搜索、筛选、分页、批量操作和行详情，用示例数据验证列与行操作可更换。 [请求明细](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/plugins/usage/client.js#L62-L114) |
| List / Detail | 从 Sessions、Library 和 Artifacts 提炼列表、分组树、详情阅读、版本和分享。 [Sessions](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/plugins/sessions/client.js) · [Artifacts](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/plugins/library/artifacts.js) |
| Catalog | 从 Plugins 提炼搜索、分类、卡片网格、详情和安装状态。 [插件目录](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/plugins.js#L579-L705) |
| Form | 从 Providers、Routing groups 和插件配置提炼分组字段、高级选项、校验、导入预览和未保存提示。 [Providers 编辑器](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/app.js#L9540) · [Routing groups](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/plugins/routing/client.js#L6895) |
| Login / Signup | Web 密钥登录页提供布局参考。Signup 补一个通用表单示例。 [Web 登录](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/web.go#L394-L430) |
| Kanban Board | 新增。用现有卡片、分组和排序做基础，支持跨列移动、列内排序、自定义卡片。接入项目决定流转规则和数据更新。 [托盘重排](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/panelarrange.js#L1-L57) |
| Table / Cards / Board | 提炼视图切换，再做同一数据的表格、卡片、看板视图，共用搜索、筛选和选中项。 [上下文地图／网格](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/context.js#L903-L932) · [按请求／按值](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/plugins/redact/page.js#L514-L533) |
| Trace / Log Viewer | 保留少数特色。Routing 提供实时路径和执行步骤，Gateway 提供答复／事件／原文切换，Masking 提供前后对照。 [Routing 步骤](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/plugins/routing/client.js#L3837) · [Gateway 响应](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/plugins/gateway/client.js#L1222-L1295) · [Masking 对照](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/plugins/redact/page.js#L983-L1015) |

## 初始实施顺序与验收范围

1. 在本仓库决定支持的前端环境、组件交付方式以及主题接口。用选项菜单、对话框和分栏设置页跑通首个切片。组件目录站默认使用英文，提供可交互预览、用法与主题切换。整站风格和页面组合参考 Magpie。
2. 用组件目录的预览与用法逐项核对 Components 表中的 66 项，包括适用的主题状态、键盘和焦点行为。自动化检查集中在主题联动、弹层焦点和表格筛选与选择等共享行为。
3. 组合 Blocks，用示例数据检查页面模板能接收替换后的数据和回调。业务动作由调用方负责。用 Settings、Data Table 和 Trace / Log Viewer 的预览和示例源码说明宿主如何替换数据、接收回调和应用主题。 [#4](https://github.com/ren2019/magpie-ui/issues/4)
4. 用独立前端原型验证组件库的公开接入方式。给新接手的 Agent 提供可安装的软件包、Quick Start 和目录的 `llms.txt`。用公开导出和 mock 数据复现 Taskcafe 的两条流程。第一条是浏览看板和跨列移动卡片。第二条是在卡片中编辑标签、截止日期和清单后回到看板。检查浅色和深色，并记录 Agent 需要额外查找或补写的内容。 [Quick Start](docs/quick-start.md) · [Taskcafe](https://github.com/JordanKnott/taskcafe) · [#5](https://github.com/ren2019/magpie-ui/issues/5)

## Suggested skills

- `pstack:architect` 用于先确定组件入口、主题接口和 Blocks 的组合边界。
- `mattpocock-skills:prototype` 用于验证外观切换、分栏和复杂控件的交互。
- `pstack:typescript-best-practices` 在选择 TypeScript 后用于类型与实现规范。
- `pstack:principle-prove-it-works` 用于从接入方和浏览器验证组件及页面模板。
- `open-source-ready` 用于公开发布实现前复核许可证、素材来源和发布文件。
