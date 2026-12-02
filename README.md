# Magpie UI

**React components for desktop-style workspaces.** Build compact settings pages, data views, and interfaces that show what an AI run is doing. Let users switch between light and dark and pick an accent color for the entire app.

[Try the catalog](#run-the-catalog) · [Use it in a React app](docs/quick-start.md) · [简体中文](README.zh-CN.md)

![Magpie UI in dark mode with a component sidebar and an Appearance page showing color mode, accent colors, font, and reduced motion](docs/screenshots/appearance.png)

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

![Data Table in light mode with two projects selected, a search field, and pagination](docs/screenshots/data-table.png)

### Follow an AI run

Open **Trace** and expand the failed step to read its details. Click **Retry archive** to see the run update. Pair Trace with `CodeBlock` for output, `MessageScroller` and `Attachment` for conversation, and `Questionnaire` when a task needs an answer.

![Trace in dark mode with complete, error, and queued steps, expanded error details, and a retry button](docs/screenshots/trace.png)

## Use Magpie UI in your app

Install the preview tarball in a React 19 app and import the stylesheet once. Use Magpie's theme helpers to apply preferences before the first render. Your app supplies the data and callbacks and decides how to store them. [Quick start](docs/quick-start.md) · [Package and theme reference](docs/adr/0001-react-package-and-host-theming.md)

## Project status

The component catalog and Appearance example are available in this checkout. Settings, Dashboard, Kanban, and other page Blocks are tracked in #4. A standalone Taskcafe frontend will test package adoption in #5. The project license and npm publication are pending. [Page Blocks](https://github.com/ren2019/magpie-ui/issues/4) · [Consumer prototype](https://github.com/ren2019/magpie-ui/issues/5) · [Project handoff (Chinese)](https://github.com/ren2019/magpie-ui/blob/main/HANDOFF.md)

## Credits

Magpie UI draws its desktop style and theme from Magpie. Component names follow the shadcn/ui catalog. [Magpie v0.1.4838](https://github.com/yetone/magpie/tree/v0.1.4838) · [Upstream MIT notice](LICENSES/Magpie-MIT.txt) · [shadcn/ui components](https://ui.shadcn.com/docs/components#all-components)
