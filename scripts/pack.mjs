import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import pkg from "../package.json" with { type: "json" };

const stage = mkdtempSync(join(tmpdir(), "magpie-package-"));
const output = resolve(".release");
try {
  mkdirSync(output, { recursive: true });
  for (const path of ["package.json", "dist", "src", "docs", "LICENSE", "LICENSES"]) {
    cpSync(path, join(stage, path), { recursive: true });
  }
  // npm displayed the last README it found when both translations were included.
  const readme = readFileSync("README.md", "utf8").replace(
    "(README.zh-CN.md)", "(https://github.com/ren2019/magpie-ui/blob/main/README.zh-CN.md)",
  );
  writeFileSync(join(stage, "README.md"), readme);
  const result = JSON.parse(execFileSync("npm", [
    "pack", "--ignore-scripts", "--json", "--pack-destination", output,
  ], { cwd: stage, encoding: "utf8" }));
  const [archive] = Object.values(result);
  const files = new Set(archive.files.map(file => file.path));
  for (const file of ["LICENSE", "LICENSES/Magpie-MIT.txt", "README.md", "docs/quick-start.md",
    ...Object.values(pkg.exports).flatMap(entry => Object.values(typeof entry === "string" ? [entry] : entry))]) {
    if (!files.has(file.replace(/^\.\//, ""))) throw new Error("Package is missing " + file);
  }
  console.log(archive.filename, archive.integrity);
} finally {
  rmSync(stage, { recursive: true, force: true });
}
