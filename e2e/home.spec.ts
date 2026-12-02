import { expect, test } from "@playwright/test";

test("the site is Arabic-first and right-to-left", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("العربية تفتح لك أبوابًا جديدة");
  await expect(page.getByRole("link", { name: /Start learning/ }).first()).toHaveAttribute("href", "/learn");
});

test("the first-taste exercise gives feedback and invites the learner on", async ({ page }) => {
  await page.goto("/");
  const taste = page.locator("section", { has: page.getByRole("heading", { name: /Try it now/ }) });
  await taste.getByRole("button", { name: "Thank you" }).click();
  await expect(taste.getByText(/walking into a shop/)).toBeVisible();
  await taste.getByRole("button", { name: "Hello", exact: true }).click();
  await expect(taste.getByText("marḥaban")).toBeVisible();
  await expect(taste.getByRole("link", { name: /Lesson 1/ })).toBeVisible();
});

test("varieties switch with native radio buttons", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("radio", { name: /Levantine/ }).check();
  await expect(page.getByText("kīfak?")).toBeVisible();
});
