import { expect, test } from "@playwright/test";

test("preserves table selection across pages and applies page selection to filtered rows", async ({ page }) => {
  await page.goto("/#/data-table");
  const filter = page.getByRole("searchbox", { name: "Filter projects" });
  const selected = page.getByRole("status").filter({ hasText: /selected/ });
  const atlas = page.getByRole("checkbox", { name: "Select Atlas" });
  const studio = page.getByRole("checkbox", { name: "Select Studio" });

  await atlas.check();
  await expect(selected).toHaveText("1 selected");
  await expect(page.getByRole("checkbox", { name: "Select page" })).toHaveJSProperty("indeterminate", true);

  await page.getByRole("button", { name: "Next", exact: true }).click();
  await studio.check();
  await expect(selected).toHaveText("2 selected");

  await filter.fill("Studio");
  await expect(atlas).toBeHidden();
  await expect(studio).toBeChecked();
  await page.getByRole("checkbox", { name: "Select page" }).uncheck();
  await expect(studio).not.toBeChecked();
  await expect(selected).toHaveText("1 selected");

  await filter.fill("nothing-matches");
  await expect(page.getByRole("cell", { name: "No matching records." })).toBeVisible();
  await expect(selected).toHaveText("1 selected");

  await filter.clear();
  await expect(atlas).toBeChecked();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(studio).not.toBeChecked();
});
