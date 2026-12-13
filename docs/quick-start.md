# Quick start

Install Magpie UI in a React 19 app and switch between light and dark appearance. Use Node.js 22.12 or later and pnpm 10.

## Install in your app

If you need a new React app, create one with Vite.

```sh
pnpm create vite magpie-quick-start --template react-ts --no-interactive
cd magpie-quick-start
```

From your app directory, install [Magpie UI from npm](https://www.npmjs.com/package/@magpie-ui/react). React and React DOM are peer dependencies. If your app already uses React 19, you can omit them from the command.

```sh
pnpm add @magpie-ui/react react@19 react-dom@19
# or
npm install @magpie-ui/react react@19 react-dom@19
```

### Moving from the local preview

If pnpm reports `ERR_PNPM_TARBALL_INTEGRITY` after a local preview install, check for a `file:` dependency. If present, remove it first so the lockfile drops the local archive's integrity hash. Then install the registry version and commit both the manifest and the updated lockfile.

```sh
pnpm remove @magpie-ui/react
pnpm add @magpie-ui/react
```

Check that the dependency no longer points to a `.tgz` file. Run `pnpm install --frozen-lockfile` and `pnpm build` in a clean checkout before deleting the old archive.

## Render your first components

Magpie UI supplies theme variables. Your app sets the page colors. Replace `src/index.css` in the Vite app with the following styles.

```css
body {
  margin: 0;
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
}
```

Replace `src/main.tsx` with the example below. Import the component stylesheet once, then your app styles. Apply the theme before rendering.

```tsx
import { createRoot } from "react-dom/client";
import { Button } from "@magpie-ui/react";
import { applyTheme, parseThemePreferences } from "@magpie-ui/react/theme";
import type { ThemeMode } from "@magpie-ui/react/theme";
import "@magpie-ui/react/styles.css";
import "./index.css";

function setMode(mode: ThemeMode) {
	applyTheme(document.documentElement, parseThemePreferences({ mode }), {
		colorScheme: window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
		prefersReducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
	});
}

const container = document.getElementById("root");
if (!container) throw new Error("Missing root element");

setMode("system");
createRoot(container).render(
	<main style={{ display: "flex", gap: 8, padding: 24 }}>
		<Button onClick={() => setMode("light")}>Light appearance</Button>
		<Button variant="outline" onClick={() => setMode("dark")}>Dark appearance</Button>
	</main>,
);
```

Run `pnpm dev` in your app and open the URL printed by Vite. Click both buttons. The page background and buttons should change with the theme. Run `pnpm build` to check the types and produce a production build.

Your app owns stored preferences. To keep system mode in sync, listen for changes to the color scheme and reduced motion media queries and reapply the theme. Use semantic CSS variables such as `--background`, `--foreground`, and `--border` in your own layouts.

## Find a component

Open **Agent docs** in the component catalog or request `llms.txt` from the catalog's base URL. Follow a component link for exact Magpie UI imports, props, and examples. You can also open **Markdown** beside the import on any component page.
