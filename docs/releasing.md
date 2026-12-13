# Publishing @magpie-ui/react

Use a clean checkout of the release commit, Node.js 22.12 or later, pnpm 10 and the public npm registry. Set a new version in `package.json` before packing. Check that the account has publish access to the `magpie-ui` organization.

```sh
npm whoami
npm org ls magpie-ui "$(npm whoami)"
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
```

## Prepare the archive

npm selected `README.zh-CN.md` for the 0.1.0 package page when both READMEs shipped. To keep English as the default, pack a temporary copy with a single README and link to the Chinese edition on GitHub. Run these commands from the repository root in the same shell. The package's `files` list controls which source files go into the archive.

```sh
release_dir="$(mktemp -d)"
mkdir "$release_dir/package"
cp -R dist src docs LICENSE LICENSES package.json "$release_dir/package/"
sed 's|(README.zh-CN.md)|(https://github.com/ren2019/magpie-ui/blob/main/README.zh-CN.md)|' README.md > "$release_dir/package/README.md"
version="$(node -p 'require("./package.json").version')"
archive="$release_dir/magpie-ui-react-$version.tgz"
(cd "$release_dir/package" && npm pack --pack-destination "$release_dir")
tar -tzf "$archive"
npm publish "$archive" --access public --tag latest --dry-run
```

Check the version, compiled JS and declarations, CSS imports, both licenses, README and Quick start. Install the archive in a temporary React 19 app and test the production build.

## Publish and verify

For a public release on `latest`, publish the archive you tested and complete the npm verification prompt.

```sh
npm publish "$archive" --access public --tag latest
```

Processing can take a few minutes. Wait until `latest` resolves to the release version and a clean client can download it. Compare the registry download with the local archive.

```sh
npm view @magpie-ui/react@latest version dist.integrity
mkdir -p "$release_dir/download"
(cd "$release_dir/download" && npm pack "@magpie-ui/react@$version" --prefer-online)
cmp "$archive" "$release_dir/download/$(basename "$archive")"
```

Follow the [Quick start](quick-start.md) in a fresh app. Run the [board prototype](../examples/taskcafe/) with the published version. Verify that a second copy with only source files, the manifest and the lockfile can run `pnpm install --frozen-lockfile --store-dir "$(mktemp -d)"` and `pnpm build`.
