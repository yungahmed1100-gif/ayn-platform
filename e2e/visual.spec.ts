import { test } from "@playwright/test";
import { PROFILE, continueStep, seedProgress } from "./helpers";

const OUT = process.env.SHOT_DIR;
const WIDTHS = [320, 768, 1024, 1440];

test.describe("visual capture", () => {
  test.skip(!OUT, "set SHOT_DIR to capture screenshots");

  for (const width of WIDTHS) {
    test(`home @${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1300);
      await page.screenshot({ path: `${OUT}/home-${width}.png`, fullPage: true });
    });
  }

  for (const width of [390, 1280]) {
    test(`app screens @${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/learn");
      await page.screenshot({ path: `${OUT}/onboarding-${width}.png`, fullPage: true });

      await seedProgress(page, {
        profile: PROFILE,
        items: {},
        lessons: { "first-conversations/greet-someone": { completedAt: Date.now() } },
        capabilities: { greet: { unlockedAt: Date.now() } },
        lastVisitAt: null,
      });
      await page.goto("/learn");
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${OUT}/path-${width}.png`, fullPage: true });

      await page.goto("/learn/first-conversations/first-letters");
      await page.screenshot({ path: `${OUT}/lesson-intro-${width}.png`, fullPage: true });
      await continueStep(page);
      await page.getByRole("button", { name: "Once" }).click();
      await page.waitForTimeout(400);
      await page.screenshot({ path: `${OUT}/lesson-notice-${width}.png`, fullPage: true });
      await page.getByRole("button", { name: "Twice" }).click();
      await continueStep(page);
      await continueStep(page);
      await page.waitForTimeout(400);
      await page.screenshot({ path: `${OUT}/lesson-letters-${width}.png`, fullPage: true });

      await page.goto("/progress");
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${OUT}/progress-${width}.png`, fullPage: true });
    });
  }
});
