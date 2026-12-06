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

test("story map: hovering zones moves the highlight and coordinates", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const map = page.getByRole("navigation", { name: "Choose a zone" });
  await expect(map.getByRole("button", { name: /Oman/ })).toHaveAttribute("aria-current", "true");
  await map.getByRole("button", { name: /The Gulf/ }).hover();
  await expect(map.getByRole("button", { name: /The Gulf/ })).toHaveAttribute("aria-current", "true");
  await expect(page.getByText(/25° 17′ N · 51° 32′ E/)).toBeAttached();
  await map.getByRole("button", { name: /The Levant/ }).hover();
  await expect(map.getByRole("button", { name: /The Levant/ })).toHaveAttribute("aria-current", "true");
});

test("story map: open Egypt, step to the Maghreb, then go back", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const section = page.locator("section[aria-labelledby='map-heading']");
  await page.getByRole("button", { name: /Egypt/ }).click();
  await expect(section).toHaveAttribute("data-open", "true");
  await expect(section.locator("article[data-current='true'] h3")).toContainText("Cairo");
  await expect(page.getByRole("button", { name: /Back/ })).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(section.locator("article[data-current='true'] h3")).toContainText("Fez");
  await expect(section.locator("article[data-current='true']")).toContainText("lābās");
  await page.keyboard.press("Escape");
  await expect(section).toHaveAttribute("data-open", "false");
});

test("story map: keyboard alone can open a story and come back", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: /Oman/ }).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("article[data-current='true'] h3")).toContainText("Muscat");
  await page.keyboard.press("Enter");
  await expect(page.locator("section[aria-labelledby='map-heading']")).toHaveAttribute("data-open", "false");
  await expect(page.getByRole("button", { name: /Oman/ })).toBeFocused();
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

test("the Omani culture section presents five customs", async ({ page }) => {
  await page.goto("/");
  const culture = page.locator("section", { has: page.getByRole("heading", { name: /Oman in every lesson/ }) });
  await expect(culture.getByRole("heading", { level: 3 })).toHaveCount(5);
  await expect(culture.getByRole("heading", { name: /The majlis/ })).toBeVisible();
});

test("the mission line is a real heading with an English line for beginners", async ({ page }) => {
  await page.goto("/");
  const mission = page.getByRole("heading", { level: 2, name: /Culture makes you belong there/ });
  await expect(mission).toContainText("والثقافة تجعلك من أهله");
});

test("the particle layer is decorative and the gold mark stays as the fallback", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("section[aria-labelledby='hero-heading'] canvas")).toHaveAttribute("aria-hidden", "true");
  await expect(page.getByRole("img", { name: "ع" })).toBeAttached();
});
