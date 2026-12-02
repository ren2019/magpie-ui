import { expect, test } from "@playwright/test";

test("applies theme changes to the catalog and restores them on the first render", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    const observer = new MutationObserver(() => {
      const heading = document.querySelector("#catalog-content h1");
      if (!heading) return;
      document.documentElement.dataset.firstAppearance = [
        getComputedStyle(document.documentElement).colorScheme,
        getComputedStyle(heading).getPropertyValue("--primary").trim(),
        getComputedStyle(document.body).fontFamily,
      ].join("|");
      observer.disconnect();
    });
    observer.observe(document, { childList: true, subtree: true });
  });
  await page.goto("/");
  const root = page.locator("html");

  await expect(page.getByRole("button", { name: "System", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(root).toHaveCSS("color-scheme", "light");
  await expect(root).toHaveCSS("--primary", "#4f46e5");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(root).toHaveCSS("color-scheme", "dark");
  await expect(root).toHaveCSS("--primary", "#a5b4fc");
  await page.getByRole("button", { name: "Light", exact: true }).click();
  await expect(root).toHaveCSS("color-scheme", "light");

  await page.getByRole("button", { name: "Blue", exact: true }).click();
  await page.getByRole("navigation", { name: "Catalog" }).getByRole("link", { name: "Button", exact: true }).click();
  await expect(page.getByRole("button", { name: "Save changes" })).toHaveCSS("background-color", "rgb(37, 99, 235)");
  await page.getByRole("navigation", { name: "Catalog" }).getByRole("link", { name: "Appearance", exact: true }).click();
  await page.getByRole("button", { name: "Custom accent", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Custom accent" });
  await dialog.getByRole("textbox", { name: "Hex color" }).fill("salmon");
  await dialog.getByRole("button", { name: "Apply color" }).click();
  await expect(dialog.getByRole("alert")).toHaveText("Enter a color such as #4f46e5.");
  await dialog.getByRole("textbox", { name: "Hex color" }).fill("#9c457c");
  await dialog.getByRole("button", { name: "Apply color" }).click();
  await expect(root).toHaveCSS("--primary", "#9c457c");

  await page.getByRole("combobox", { name: "Interface font" }).click();
  await page.getByRole("option", { name: "Monospace" }).click();
  await expect(page.getByRole("heading", { name: "Appearance" })).toHaveCSS("font-family", /monospace/);

  const background = page.locator("body");
  await expect(background).not.toHaveCSS("background-image", /url\(/);
  await page.locator('input[type="file"]').setInputFiles({
    name: "background.png",
    mimeType: "image/png",
    buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a+XcAAAAASUVORK5CYII=", "base64"),
  });
  await expect(background).toHaveCSS("background-image", /data:image\/png/);
  await page.reload();
  await expect(background).toHaveCSS("background-image", /data:image\/png/);
  await page.getByRole("button", { name: "Remove", exact: true }).click();
  await expect(background).not.toHaveCSS("background-image", /url\(/);

  const motion = page.getByRole("switch", { name: "Reduce motion" });
  await motion.click();
  await expect(motion).toHaveAttribute("aria-checked", "true");
  await expect(motion.locator("span")).toHaveCSS("transition-duration", "0s");
  await page.getByRole("button", { name: "Dark", exact: true }).click();
  await expect(root).toHaveCSS("color-scheme", "dark");
  const darkAccent = await root.evaluate((element) => getComputedStyle(element).getPropertyValue("--primary").trim());

  await page.reload();
  await expect(root).toHaveAttribute("data-first-appearance", new RegExp(`^dark\\|${darkAccent}\\|.*monospace`));
  await expect(page.getByRole("button", { name: "Custom accent" })).toHaveAttribute("aria-pressed", "true");
  await expect(motion).toHaveAttribute("aria-checked", "true");
});

test("keeps keyboard focus inside a dialog and returns it to the trigger on Escape", async ({ page }) => {
  await page.goto("/#/dialog");
  const trigger = page.getByRole("button", { name: "Rename workspace" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Rename workspace" });
  const field = dialog.getByRole("textbox", { name: "Workspace name" });
  await expect(dialog).toBeVisible();
  await expect(field).toBeFocused();

  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "Close dialog" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(field).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("opens the matching example code while keeping the preview interactive", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#/button");
  const formExample = page.getByRole("region", { name: "Form actions" });
  const disclosure = formExample.locator("summary");
  const source = formExample.getByLabel("Form actions source");
  const save = formExample.getByRole("button", { name: "Save changes" });
  const status = formExample.getByRole("status");

  await expect(page.getByRole("region", { name: "Sizes" }).getByRole("button", { name: "Small" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Disabled" }).getByRole("button", { name: "Unavailable" })).toBeDisabled();
  await expect(page.getByRole("table", { name: "API reference" }).getByRole("rowheader", { name: "variant" })).toBeVisible();
  await expect(source).toBeHidden();
  await disclosure.press("Enter");
  await expect(disclosure.getByText("Hide code")).toBeVisible();
  await expect(source).toBeVisible();
  await expect(source).toContainText("Changes saved.");
  await expect(page.getByRole("region", { name: "Sizes" }).getByLabel("Sizes source")).toBeHidden();
  await formExample.getByRole("button", { name: "Copy code" }).click();
  await expect(formExample.getByRole("button", { name: "Copied" })).toBeVisible();
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard.trimEnd()).toBe(await source.textContent());

  await save.click();
  await expect(status).toHaveText("Changes saved.");
  await disclosure.click();
  await expect(source).toBeHidden();
  await expect(status).toHaveText("Changes saved.");
});
