import { expect, test } from "@playwright/test";

test("homepage hero shows the promise and primary action", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Arabic, one meaningful moment/);
  await expect(page.getByRole("link", { name: /Start learning/ }).first()).toHaveAttribute("href", "/learn");
});

test("the first-taste exercise gives meaning-first feedback and invites the learner on", async ({ page }) => {
  await page.goto("/");
  const taste = page.locator("section", { has: page.getByRole("heading", { name: /Try it now/ }) });
  await taste.getByRole("button", { name: "Thank you" }).click();
  await expect(taste.getByText(/walking into a shop/)).toBeVisible();
  await taste.getByRole("button", { name: "Hello" }).click();
  await expect(taste.getByText("marḥaban")).toBeVisible();
  await expect(taste.getByRole("link", { name: /Continue with lesson 1/ })).toBeVisible();
});

test("the Arabic accent line reveals its meaning on request", async ({ page }) => {
  await page.goto("/");
  const toggle = page.locator('button[aria-controls="accent-gloss"]');
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText(/Arabic opens new doors for you/)).toBeVisible();
});

test("varieties are presented side by side and switchable", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("radio", { name: /Levantine Arabic/ }).click();
  await expect(page.getByText("kīfak?")).toBeVisible();
});
