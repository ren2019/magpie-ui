import { readFileSync } from "node:fs";
import type { Plugin } from "vite";
import packageInfo from "../../../package.json" with { type: "json" };
import { componentGroups } from "../src/content/catalog.ts";
import { componentImport, componentMarkdownPath, examplePath } from "../src/content/catalog-entry.ts";
import type { ComponentDoc } from "../src/content/catalog-entry.ts";

function renderIndex() {
  const groups = componentGroups.map(({ title, entries }) => [
    `## ${title}`,
    "",
    ...entries.map(({ slug, name, description }) => `- [${name}](./${componentMarkdownPath(slug)}) ${description}`),
  ].join("\n"));

  return [
    "# Magpie UI",
    "",
    `> ${packageInfo.name} ${packageInfo.version}. React 19 components for desktop-style interfaces.`,
    "",
    "- [Quick start](./quick-start.md) Install Magpie UI from npm and render your first component.",
    "",
    groups.join("\n\n"),
    "",
  ].join("\n");
}

function tableRow(cells: readonly string[]) {
  return `| ${cells.map((cell) => cell.replaceAll("|", "\\|")).join(" | ")} |`;
}

function renderComponent(component: ComponentDoc, catalogRoot: URL) {
  const { slug, name, description, examples, api, behavior } = component;
  const exampleSections = examples.map(({ id, title, description }) => {
    const source = readFileSync(new URL(`src/${examplePath(id)}`, catalogRoot), "utf8").trimEnd();
    return [`### ${title}`, description, `\`\`\`tsx\n${source}\n\`\`\``].join("\n\n");
  });

  const reference = [
    "## API reference",
    "",
    tableRow(api.columns),
    tableRow(api.columns.map(() => "---")),
    ...api.rows.map((row) => tableRow(row.map((cell, index) => index === row.length - 1 ? cell : `\`${cell}\``))),
  ].join("\n");

  return [
    `# ${name}`,
    description,
    `[Quick start](../quick-start.md) · [Component index](../llms.txt) · [Interactive preview](../#/${slug})`,
    "## Import",
    `\`\`\`tsx\n${componentImport(component)}\n\`\`\``,
    "## Examples",
    ...exampleSections,
    ...(behavior ? ["## Behavior", behavior] : []),
    reference,
  ].join("\n\n") + "\n";
}

export function catalogMarkdown(catalogRoot: URL): Plugin {
  const pages = new Map<string, () => string>([
    ["llms.txt", renderIndex],
    ["quick-start.md", () => readFileSync(new URL("../../docs/quick-start.md", catalogRoot), "utf8")],
  ]);
  for (const { entries } of componentGroups) {
    for (const entry of entries) {
      const path = componentMarkdownPath(entry.slug);
      if (pages.has(path)) throw new Error(`Duplicate component documentation path: ${path}`);
      pages.set(path, () => renderComponent(entry, catalogRoot));
    }
  }

  return {
    name: "magpie-catalog-markdown",
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const path = request.url?.split("?", 1)[0]?.slice(1);
        const render = path ? pages.get(path) : undefined;
        if (!render || (request.method !== "GET" && request.method !== "HEAD")) {
          next();
          return;
        }
        const mimeType = path === "llms.txt" ? "text/plain" : "text/markdown";
        response.setHeader("Content-Type", `${mimeType}; charset=utf-8`);
        response.end(request.method === "HEAD" ? undefined : render());
      });
    },
    generateBundle() {
      for (const [fileName, render] of pages) {
        this.emitFile({ type: "asset", fileName, source: render() });
      }
    },
  };
}
