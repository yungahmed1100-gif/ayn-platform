import { expect, test } from "@playwright/test";
import { PROFILE, seedProgress } from "./helpers";

const DAY = 24 * 60 * 60 * 1000;

test("items that are due come back in review, and the schedule moves forward", async ({ page }) => {
  const past = Date.now() - 2 * DAY;
  const item = { box: 1, dueAt: past + DAY, seen: 1, lastReviewedAt: past, lastMode: "meaning" };
  await seedProgress(page, {
    profile: PROFILE,
    items: { marhaban: item, shukran: item, "sabah-al-khayr": item },
    lessons: {},
    capabilities: {},
    lastVisitAt: past,
  });

  await page.goto("/review");
  await expect(page.getByRole("heading", { name: "3 phrases are ready" })).toBeVisible();
  await page.getByRole("button", { name: /Start review/ }).click();

  for (let i = 0; i < 3; i += 1) {
    await expect(page.getByText(`Review · ${i + 1} of 3`)).toBeVisible();
    const advance = page.getByRole("button", { name: /^(Next|Finish)/ });
    const options = page.locator("main ul[role=list] button");
    const count = await options.count();
    for (let o = 0; o < count && (await advance.isDisabled()); o += 1) {
      if (await options.nth(o).isEnabled()) await options.nth(o).click();
    }
    await advance.click();
  }

  await expect(page.getByRole("heading", { name: /You recalled \d of 3 without help/ })).toBeVisible();
  await page.goto("/review");
  await expect(page.getByRole("heading", { name: /You.re all caught up/ })).toBeVisible();
});

test("a learner returning after a break is welcomed back, not shamed", async ({ page }) => {
  await seedProgress(page, {
    profile: PROFILE,
    items: {},
    lessons: { "first-conversations/greet-someone": { completedAt: Date.now() - 10 * DAY } },
    capabilities: { greet: { unlockedAt: Date.now() - 10 * DAY } },
    lastVisitAt: Date.now() - 10 * DAY,
  });
  await page.goto("/learn");
  await expect(page.getByText(/Good to see you again/)).toBeVisible();
  await expect(page.getByRole("link", { name: /Continue lesson/ })).toBeVisible();
});

test("corrupted saved data falls back to a clean start", async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem("ayn-progress", '{"state":{"items":"oops"},"version":1}'));
  await page.goto("/learn");
  await expect(page.getByRole("heading", { name: /What would you most like Arabic for/ })).toBeVisible();
});
