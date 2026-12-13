import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium, expect } from "@playwright/test";
import pkg from "../package.json" with { type: "json" };

const mode = process.argv[2];
assert.ok(["registry", "candidate", "published"].includes(mode));
const dir = mkdtempSync(join(tmpdir(), "magpie-consumer-"));
const source = join(dir, "source");
const clean = join(dir, "clean");
const archive = "magpie-ui-react-" + pkg.version + ".tgz";
const manifest = JSON.parse(readFileSync("examples/taskcafe/package.json", "utf8"));
const version = mode === "registry" ? manifest.dependencies[pkg.name] : pkg.version;
const inputs = ["index.html", "package.json", "src", "tsconfig.json"];
function copy(from, to, paths) {
  mkdirSync(to);
  for (const path of paths) cpSync(join(from, path), join(to, path), { recursive: true });
}
function run(cwd, command, ...args) {
  execFileSync(command, args, { cwd, stdio: "inherit" });
}

async function exerciseBoard() {
  const { preview } = await import(pathToFileURL(join(clean, "node_modules/vite/dist/node/index.js")));
  const server = await preview({ root: clean, configFile: false, preview: { host: "127.0.0.1", port: 0 } });
  let browser;
  try {
    browser = await chromium.launch();
    const page = await browser.newPage({ reducedMotion: "reduce" });
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(server.resolvedUrls.local[0]);
    const role = (role, name) => page.getByRole(role, { name, exact: true });
    const title = "Review onboarding copy";
    const trigger = role("button", title);
    await role("button", "Move " + title).press("Enter");
    await role("menuitem", "Move to In progress").press("Enter");
    await expect(role("region", "In progress").getByRole("article", { name: title })).toBeVisible();
    await trigger.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    const background = locator => locator.evaluate(node => getComputedStyle(node).backgroundColor);
    const body = page.locator("body");
    const lightBody = await background(body);
    const lightDialog = await background(dialog);
    await role("checkbox", "Engineering").press("Space");
    await role("checkbox", "Collect feedback").press("Space");
    const date = page.getByPlaceholder("YYYY-MM-DD");
    await date.fill("2026-12-23");
    await date.press("Tab");
    await role("button", "Save changes").press("Enter");
    await expect(dialog).toBeHidden();
    await page.getByRole("switch").press("Space");
    await trigger.press("Enter");
    await expect(date).toHaveValue("2026-12-23");
    await expect(role("checkbox", "Engineering")).toBeChecked();
    await expect(role("checkbox", "Collect feedback")).toBeChecked();
    await expect(body).not.toHaveCSS("background-color", lightBody);
    await expect(dialog).not.toHaveCSS("background-color", lightDialog);
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    assert.deepEqual(errors, []);
  } finally {
    await browser?.close();
    await server.close();
  }
}

try {
  copy("examples/taskcafe", source, inputs);
  if (mode === "candidate") {
    cpSync(resolve(".release", archive), join(source, archive));
    manifest.dependencies[pkg.name] = "file:./" + archive;
    writeFileSync(join(source, "package.json"), JSON.stringify(manifest));
    run(source, "npm", "install", "--package-lock-only", "--no-audit", "--no-fund");
    copy(source, clean, [...inputs, archive, "package-lock.json"]);
    run(clean, "npm", "ci", "--no-audit", "--no-fund");
  } else {
    manifest.dependencies[pkg.name] = version;
    writeFileSync(join(source, "package.json"), JSON.stringify(manifest));
    run(source, "pnpm", "install", "--lockfile-only", "--prefer-offline");
    const lock = readFileSync(join(source, "pnpm-lock.yaml"), "utf8");
    assert.doesNotMatch(lock, /\b(?:file|link|workspace):/);
    copy(source, clean, [...inputs, "pnpm-lock.yaml"]);
    run(clean, "pnpm", "install", "--frozen-lockfile", "--store-dir", join(dir, "empty-store"),
      "--fetch-retries=5", "--fetch-retry-mintimeout=1500", "--fetch-retry-maxtimeout=6000");
  }
  const installed = JSON.parse(readFileSync(join(clean, "node_modules", pkg.name, "package.json"), "utf8"));
  assert.equal(installed.version, version);
  if (mode !== "registry") {
    // Compile the actual catalog examples against the shipped type declarations.
    cpSync("apps/docs/src/examples/components/blocks", join(clean, "src/blocks"), { recursive: true });
    run(clean, "node", "--input-type=module", "-e",
      'import * as blocks from "@magpie-ui/react/blocks";' +
      'if (Object.keys(blocks).length < 11) throw new Error("Missing block exports");');
  }
  run(clean, "npm", "run", "build");
  await exerciseBoard();
  console.log("Verified", mode, pkg.name, installed.version);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
