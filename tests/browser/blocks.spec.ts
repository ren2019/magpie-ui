import { expect, test } from "@playwright/test";
import { blockDocs } from "../../apps/docs/src/content/blocks";

test("every block has a preview, inputs and copyable source", async ({ page }) => {
  await page.goto("/#/blocks");
  await expect(page.locator(".component-grid a")).toHaveCount(11);
  for (const block of blockDocs) {
    await page.goto("/#/" + block.slug);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(block.name);
    await expect(main.locator(".mp-block").first()).toBeVisible();
    await expect(main.locator(".component-import")).toContainText("@magpie-ui/react/blocks");
    await expect(main.getByRole("table", { name: "API reference" })).toBeVisible();
    await main.locator("summary").filter({ hasText: "View code" }).click();
    await expect(main.locator(".example-code")).toContainText(block.symbol!);
  }
});

test("search, status and selected IDs survive view switches", async ({ page }) => {
  await page.goto("/#/blocks/views");
  const select = page.getByRole("checkbox", { name: "Select Atlas review" });
  const query = page.getByRole("searchbox", { name: "Search records" });
  const filter = page.getByLabel("Filter status");
  await select.check();
  await query.fill("Atlas");
  await filter.selectOption("active");
  for (const name of ["Cards", "Board", "Table"]) {
    await page.getByRole("button", { name, exact: true }).click();
    await expect(select).toBeChecked();
    await expect(query).toHaveValue("Atlas");
    await expect(filter).toHaveValue("active");
    await expect(page.getByRole("checkbox", { name: /Select Atlas research|Select Studio review/ })).toHaveCount(0);
  }
  await query.fill("");
  await filter.selectOption("");
  await expect(select).toBeChecked();
  await expect(page.getByRole("checkbox", { name: "Select Studio review" })).not.toBeChecked();
});

test("settings link, keyboard resize and compact navigation", async ({ page }) => {
  await page.goto("/#/blocks/settings");
  const divider = page.getByRole("separator", { name: "Resize sidebar" });
  await divider.press("ArrowRight");
  await page.getByRole("button", { name: "Notifications", exact: true }).click();
  await page.getByLabel("Activity digest").selectOption("Daily");
  await page.reload();
  await expect(page.getByLabel("Activity digest")).toBeVisible();
  await expect(divider).toHaveAttribute("aria-valuenow", "34");
  await page.setViewportSize({ width: 375, height: 750 });
  await expect(divider).toBeHidden();
  await page.getByRole("button", { name: "Appearance", exact: true }).click();
  await expect(page.getByRole("switch", { name: "Compact list rows" })).toBeChecked();
});

test("hosts can move and reorder cards, validate imports and retry a trace", async ({ page }) => {
  await page.goto("/#/blocks/kanban");
  const todo = page.getByRole("region", { name: "To do" });
  await page.getByRole("button", { name: "Move down Review onboarding copy" }).click();
  await expect(todo.getByRole("article").first()).toHaveAttribute("aria-label", "Interview beta users");
  await page.getByLabel("Move Review onboarding copy", { exact: true }).selectOption("done");
  await expect(page.getByRole("region", { name: "Done" }).getByRole("article")).toHaveCount(2);
  await page.goto("/#/blocks/form");
  await page.getByText("Import settings", { exact: true }).click();
  await page.getByLabel("JSON settings").fill('{"name":"Atlas","limit":"25"}');
  await page.getByRole("button", { name: "Preview import" }).click();
  await page.getByRole("button", { name: "Apply to draft" }).click();
  await expect(page.getByRole("status")).toHaveText("Unsaved changes");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("Saved workspace · Atlas · 25 per day")).toBeVisible();
  await page.goto("/#/blocks/trace");
  await page.getByRole("button", { name: "Retry", exact: true }).click();
  await page.getByRole("button", { name: "Response" }).click();
  await expect(page.getByRole("article")).toHaveText("Archive opened.");
});
