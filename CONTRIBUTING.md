# Contributing to Magpie UI

Bug reports, feature proposals, documentation fixes and pull requests are welcome. Search [existing issues](https://github.com/ren2019/magpie-ui/issues?q=is%3Aissue) first. For a new component or a change to the public API, describe the use case in an issue before starting a large patch.

Use sample data in reproductions and screenshots. Remove credentials, private URLs and personal information. [Report security vulnerabilities privately](SECURITY.md).

## Run the catalog

Fork the repository and create a branch from `main`. From the repository root, use Node.js 22.12 or later and pnpm 10. CI uses Node.js 24 and pnpm 10.31.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL printed by Vite. Check UI changes in light and dark mode and try the affected controls with the keyboard.

## Prepare a pull request

- Keep the change focused. Explain what changed, link any related issue and describe how you tested it. Include a screenshot for visual changes when useful.
- For a public API or example change, update the [catalog entry](apps/docs/src/content/) and [runnable example](apps/docs/src/examples/components/) together. These also supply the generated Markdown.
- Use English for catalog copy and examples. Keep [README.md](README.md) and [README.zh-CN.md](README.zh-CN.md) in sync.

For component or catalog changes, install Chromium once and run the checks from the repository root.

```sh
pnpm exec playwright install chromium
pnpm typecheck
pnpm test
```

For packaging or export changes, also run `pnpm pack:release` and then `pnpm test:consumer`. See [Releasing](docs/releasing.md) for details.
