# Releasing @magpie-ui/react

The maintainer chooses the version and publishes a stable GitHub Release. GitHub Actions builds the package, checks it in a standalone app, publishes it to npm and verifies the public download. Pushes and pull requests run CI only.

## One-time setup

The GitHub environment `npm` allows deployment from version tags matching `v*`. In the package's [trusted publisher settings](https://docs.npmjs.com/trusted-publishers/), authorize GitHub Actions for owner `ren2019`, repository `magpie-ui`, workflow filename `publish.yml` and environment `npm`. Allow direct publishing. Only the publish job requests an OIDC token. Keep long-lived npm credentials out of GitHub.

## Before publishing

1. Update the version in the root `package.json`. Use a new stable version. Keep the standalone example on an available registry version until the new version is public.
2. Check the public API, runnable examples, release notes and both READMEs. Run the same checks as CI from a clean checkout with Node 24 and pnpm 10.31.0.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm typecheck
pnpm test
pnpm pack:release
pnpm test:consumer
```

The pack step creates a candidate in `.release/`. It includes the English README with a link to the Chinese edition. Including both files caused npm to display the Chinese README for 0.1.0. The consumer tests build a copy of Taskcafe outside the workspace using the registry package and a separate copy using the candidate. The registry test uses a frozen lockfile and an empty pnpm store.

## Release and recovery

Publish a [GitHub Release](https://github.com/ren2019/magpie-ui/releases/new) targeting the tested commit on `main`. Use a tag of the form `vX.Y.Z` matching the manifest. Drafts and prereleases do not publish to npm.

The workflow validates the tag and commit, reruns CI and publishes the exact archive tested by CI. The verification job retries while the public registry catches up, checks the `latest` integrity and archive bytes, then installs that version from npm in a clean app and runs Chromium.

If verification times out, inspect the [workflow runs](https://github.com/ren2019/magpie-ui/actions) and rerun failed jobs while the archive is retained. A rerun skips uploading an existing version. Investigate any checksum mismatch before releasing a corrected version. npm versions cannot be overwritten.

To repeat verification locally, put the workflow's original archive in `.release/` at the release commit and run the following commands after installing the development dependencies and Chromium.

```sh
node scripts/verify-release.mjs
node scripts/consumer.mjs published
```
