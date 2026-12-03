import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { PROFILE, seedProgress } from "./helpers";

const ROUTES = ["/", "/learn", "/review", "/progress", "/learn/first-conversations/first-letters"];

for (const route of ROUTES) {
  test(`no automatically detectable a11y violations on ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    // Let entrance animations settle so contrast is measured on what a reader actually sees.
    await page.evaluate(() =>
      Promise.all(
        document
          .getAnimations()
          .filter((a) => a.timeline === document.timeline && a.effect?.getComputedTiming().iterations !== Infinity)
          .map((a) => a.finished),
      ),
    );
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
  });
}

test("the path view passes axe once set up", async ({ page }) => {
  await seedProgress(page, { profile: PROFILE, items: {}, lessons: {}, capabilities: {}, lastVisitAt: null });
  await page.goto("/learn");
  await expect(page.getByRole("heading", { name: /Your path is ready/ })).toBeVisible();
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});

test("a lesson can be started and answered with the keyboard alone", async ({ page }) => {
  await page.goto("/learn/first-conversations/greet-someone");
  const start = page.getByRole("button", { name: /Start$/ });
  await start.focus();
  await page.keyboard.press("Enter");
  const option = page.getByRole("button", { name: "Two people greet each other in the morning" });
  await option.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Correct", { exact: true })).toBeVisible();
});

test("reduced motion is respected", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  const duration = await page.evaluate(() => {
    const el = document.createElement("div");
    el.style.animation = "x 2s infinite";
    document.body.append(el);
    return getComputedStyle(el).animationDuration;
  });
  expect(parseFloat(duration)).toBeLessThan(0.01);
  await context.close();
});
