import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import * as blocks from "@magpie-ui/react/blocks";
import * as magpie from "@magpie-ui/react";
import packageInfo from "../../package.json" with { type: "json" };
import { catalogEntries } from "../../apps/docs/src/content/catalog";

test("publishes every component and runnable example as text", async ({ request, page }) => {
  const home = await request.get("/");
  expect(await home.text()).toContain('rel="alternate" type="text/plain" href="./llms.txt"');

  const index = await request.get("/llms.txt");
  await expect(index).toBeOK();
  expect(index.headers()["content-type"]).toMatch(/^text\/plain/);
  const indexText = await index.text();
  expect(indexText).toContain(`${packageInfo.name} ${packageInfo.version}`);
  const links = [...indexText.matchAll(/\]\(\.\/([^)]+)\)/g)].map(([, path]) => path);
  expect(links).toEqual(["quick-start.md", ...catalogEntries.map(({ slug }) => slug.startsWith("blocks/") ? `${slug}.md` : `components/${slug}.md`)]);

  const guide = await request.get("/quick-start.md");
  await expect(guide).toBeOK();
  const guideSource = await readFile(new URL("../../docs/quick-start.md", import.meta.url), "utf8");
  expect(await guide.text()).toBe(guideSource);

  await Promise.all(catalogEntries.map(async ({ slug, name, symbol = name, examples, api }) => {
    const block = slug.startsWith("blocks/");
    const response = await request.get(block ? `/${slug}.md` : `/components/${slug}.md`);
    await expect(response).toBeOK();
    expect(response.headers()["content-type"]).toMatch(/^text\/(markdown|plain)/);
    expect(Object.hasOwn(block ? blocks : magpie, symbol)).toBe(true);
    const markdown = await response.text();
    expect(markdown).toMatch(/^# /);
    expect(markdown).toContain(`# ${name}\n`);
    expect(markdown).toContain(`import { ${symbol} } from "@magpie-ui/react${block ? "/blocks" : ""}";`);
    expect(markdown).toContain("## API reference");
    expect(markdown).toContain(`| ${api.columns.join(" | ")} |`);
    for (const { id } of examples) {
      const url = new URL(`../../apps/docs/src/examples/components/${id}.tsx`, import.meta.url);
      const source = (await readFile(url, "utf8")).trimEnd();
      expect(markdown).toContain(`\`\`\`tsx\n${source}\n\`\`\``);
    }
  }));

  await page.goto("/#/date-picker");
  await expect(page.getByRole("link", { name: "Quick start" })).toHaveAttribute("href", "./quick-start.md");
  await expect(page.getByRole("link", { name: "Agent docs" })).toHaveAttribute("href", "./llms.txt");
  await expect(page.getByRole("link", { name: "Markdown" })).toHaveAttribute("href", "./components/date-picker.md");
});
