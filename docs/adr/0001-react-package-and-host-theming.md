# React package and host-managed theming

## Supported environment

Magpie UI targets React 19 in modern desktop and mobile browsers. The library exports ESM and TypeScript declarations. The catalog uses Vite. Library consumers can use any bundler that resolves package exports and CSS imports. Development requires Node.js 22.12 or later and pnpm 10.

## Distribution

Apps install [`@magpie-ui/react`](https://www.npmjs.com/package/@magpie-ui/react) from the public npm registry and commit their lockfile. Maintainers test candidate archives in an isolated app before release. The catalog uses the same public imports through the workspace. Its production build consumes the compiled package. Magpie UI uses the MIT license. [Quick start](../quick-start.md) · [License](../../LICENSE)

| Entry point | Exports |
| --- | --- |
| `@magpie-ui/react` | React components and component prop types. |
| `@magpie-ui/react/blocks` | Page templates and prop types. The host supplies records and handles actions. |
| `@magpie-ui/react/theme` | Preference types, presets, parsing, and DOM application. |
| `@magpie-ui/react/styles.css` | Component styles and semantic CSS variables. Import it once. |

The library lives in `src/`. The catalog and its example data live in `apps/docs/`. Radix Primitives handle keyboard navigation, focus, and overlays. The catalog uses compact settings rows and segmented controls from the Magpie design. The library adapts the light and dark palette and accent preset values from Magpie v0.1.4838. [Settings screenshot](https://github.com/yetone/magpie/blob/v0.1.4838/docs/screenshots/font-settings.png) · [Magpie styles](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/app.css) · [Accent presets](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/appearance.js) · [Upstream MIT notice](../../LICENSES/Magpie-MIT.txt)

## Page templates

Blocks live in `src/blocks/` and compose the public React components. Each example owns its mock data. The page layouts and examples are original to Magpie UI and draw on Magpie’s [settings](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/app.js#L20136-L20175) and [usage dashboard](https://github.com/yetone/magpie/blob/v0.1.4838/internal/gui/assets/plugins/usage/client.js). See the [runnable Block examples](https://github.com/ren2019/magpie-ui/tree/main/apps/docs/src/examples/components/blocks) for data and callback wiring. The catalog uses Lucide navigation icons. Blocks include no third-party brand artwork.

## Theme ownership

The host stores preferences in the format and location it chooses. Pass stored data through `parseThemePreferences`. The parser supplies defaults for missing or invalid values. Preferences contain the color mode, preset or custom accent, font, background image URL, and reduced-motion setting.

Call `applyTheme` before mounting a client-rendered interface. For server-rendered pages, supply equivalent attributes and variables in the initial HTML or apply them through an early boot script. The function takes an element and the current system color and motion preferences. It applies the resolved theme through data attributes and CSS variables. Apply it again when the user changes a preference or when the system preference changes.

```ts
import "@magpie-ui/react/styles.css";
import { applyTheme, parseThemePreferences } from "@magpie-ui/react/theme";

const dark = window.matchMedia("(prefers-color-scheme: dark)");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
let preferences = parseThemePreferences(savedPreferences);

function syncAppearance() {
	applyTheme(document.documentElement, preferences, {
		colorScheme: dark.matches ? "dark" : "light",
		prefersReducedMotion: motion.matches,
	});
}

syncAppearance();
dark.addEventListener("change", syncAppearance);
motion.addEventListener("change", syncAppearance);
```

In this example, `savedPreferences` comes from the host. Update `preferences`, persist it, and call `syncAppearance` when a setting changes. The catalog implements this flow with local storage. The catalog starts with a solid background. If you choose an image, the catalog applies it behind the content under a theme-colored veil. For document-wide themes, use the document root so portaled overlays inherit the theme. For a scoped theme, set the overlay's `container` inside the themed subtree.
