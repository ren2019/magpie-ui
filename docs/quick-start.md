# Quick start

Install the Magpie UI preview in a React 19 app and switch between light and dark appearance. Use Node.js 22.12 or later and pnpm 10.

## Get the preview package

Use a supplied `.tgz` package, or build one in a local Magpie UI checkout.

```sh
pnpm install --frozen-lockfile
pnpm build:library
pnpm pack
```

Keep the path to the tarball printed by `pnpm pack`. The preview is distributed as a tarball.

## Install in your app

If you need a new React app, create one with Vite.

```sh
pnpm create vite magpie-quick-start --template react-ts --no-interactive
cd magpie-quick-start
```

Run the install command in the app directory. Replace the path with the path to your tarball.

```sh
pnpm add /path/to/magpie-ui-react-0.1.0.tgz react@19 react-dom@19
```

## Render your first components

In the Vite app, replace `src/main.tsx` with the example below. Import the stylesheet once in your app entry point and apply the theme to the document before rendering.

```tsx
import { createRoot } from "react-dom/client";
import { Button } from "@magpie-ui/react";
import { applyTheme, parseThemePreferences } from "@magpie-ui/react/theme";
import type { ThemeMode } from "@magpie-ui/react/theme";
import "@magpie-ui/react/styles.css";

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
