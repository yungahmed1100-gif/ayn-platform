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

test("hero letters are buttons that name the letter", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const letter = page.getByRole("button", { name: /bāʾ/ });
  await letter.click();
  await expect(letter).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("ب · بَاء")).toBeVisible();
});

test("the letter-shape playground follows the native select and slider", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("section", { has: page.getByRole("heading", { name: /One letter, four shapes/ }) });
  await section.getByRole("combobox", { name: /Letter/ }).selectOption({ label: "ت · tāʾ" });
  await expect(section.getByText("تَمْر")).toBeVisible();
  const slider = section.getByRole("slider", { name: /Place in the word/ });
  await slider.focus();
  await page.keyboard.press("End");
  await expect(slider).toHaveAttribute("aria-valuetext", /End/);
  await expect(section.getByText("بَيْت")).toBeVisible();
});

test("looping motion can be paused from the footer and stays paused", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Pause motion/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "paused");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "paused");
  await expect(page.getByRole("button", { name: /Play motion/ })).toHaveAttribute("aria-pressed", "true");
});
