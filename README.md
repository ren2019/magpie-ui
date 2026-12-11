# Magpie UI

**A crisp, desktop-app look for the web.**

Magpie UI brings the look of yetone's Magpie desktop app to settings pages, project tables, and AI workspaces. Soft grays, fine borders, and compact controls keep busy screens easy to scan. A bright accent color marks selected items and primary buttons. [Original Magpie project](https://github.com/yetone/magpie) · [yetone on GitHub](https://github.com/yetone)

[Try the catalog](#run-the-catalog) · [Use it in a React app](docs/quick-start.md) · [简体中文](README.zh-CN.md)

![Data Table in light mode with two projects selected, a search field, and pagination](docs/screenshots/data-table.png)

Try the catalog in light or dark, then pick a different accent color. Watch the primary buttons and checkboxes take on the new color.

![Magpie UI in dark mode with a component sidebar and an Appearance page showing color mode, accent colors, font, and reduced motion](docs/screenshots/appearance.png)

## How it compares

| Project | What you start with |
| --- | --- |
| **Magpie UI** | A desktop-app look with compact controls, subtle borders, and a shared accent color. Use it for settings panes, project tables, or views that show what an AI task is doing step by step. |
| shadcn/ui | Clean defaults and components you can make your own, down to the smallest detail. [shadcn/ui introduction](https://ui.shadcn.com/docs) |
| Ant Design | Established patterns for business software, including forms and tables. [Ant Design overview](https://ant.design/docs/spec/overview/) |
| Material UI | The familiar look of Google's Material Design, with its own style for buttons, menus, and dialogs. [Material UI overview](https://mui.com/material-ui/getting-started/) |

## Run the catalog

From the repository, use Node.js 22.12 or later and pnpm 10.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL printed by Vite. In **Appearance**, switch between **Light** and **Dark**, then pick an accent color. The catalog and its component previews update together. Reload to see your settings persist.

## Try the components

The catalog includes 66 components and 79 runnable examples. Each component page shows its package import, interactive examples, and API reference. Open **View code** to copy the example you just tried, or open **Agent docs** in the sidebar for the same references in Markdown.

### Keep track of selected records

Search for **Data Table** in the sidebar. Select **Atlas**, filter for **Studio**, then clear the filter. Atlas is still selected. The table also supports sorting and pagination, with selection tied to each record's ID.

### Follow an AI run

Open **Trace** and expand the failed step to read its details. Click **Retry archive** to see the run update. Pair Trace with `CodeBlock` for output, `MessageScroller` and `Attachment` for conversation, and `Questionnaire` when a task needs an answer.

![Trace in dark mode with complete, error, and queued steps, expanded error details, and a retry button](docs/screenshots/trace.png)

## Use Magpie UI in your app

Build the preview tarball from your Magpie UI checkout.

```sh
pnpm install --frozen-lockfile
pnpm build:library
pnpm pack
```

In your React 19 app directory, install the tarball you already have or use the path printed by `pnpm pack`.

```sh
pnpm add /path/to/magpie-ui-react-0.1.0.tgz
```

Import `@magpie-ui/react/styles.css` once in your app entry point. Use Magpie's theme helpers to apply preferences before the first render. Your app supplies the data and callbacks and decides how to store them. [Quick start](docs/quick-start.md) · [Package and theme reference](docs/adr/0001-react-package-and-host-theming.md)

## Project status

The component catalog, Appearance example, and standalone board prototype are available in this checkout. The prototype exercises card moves and editing with the packaged React components. Settings, Dashboard, Kanban, and other page Blocks are tracked in #4. Magpie UI is MIT licensed. [Page Blocks](https://github.com/ren2019/magpie-ui/issues/4) · [Consumer prototype](examples/taskcafe/) · [License](LICENSE) · [Project handoff (Chinese)](https://github.com/ren2019/magpie-ui/blob/main/HANDOFF.md)

## Credits

Thanks to yetone and the Magpie contributors for the original desktop interface. Magpie UI adapts the light and dark palettes and accent colors from Magpie v0.1.4838. [Original Magpie project](https://github.com/yetone/magpie) · [yetone on GitHub](https://github.com/yetone) · [Magpie v0.1.4838](https://github.com/yetone/magpie/tree/v0.1.4838) · [Upstream MIT notice](LICENSES/Magpie-MIT.txt)

Component names follow the shadcn/ui catalog. [shadcn/ui components](https://ui.shadcn.com/docs/components#all-components)
