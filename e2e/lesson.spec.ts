import { expect, test } from "@playwright/test";
import { continueStep } from "./helpers";

test("onboarding, then lesson 1 end to end, then the capability appears in progress", async ({ page }) => {
  await page.goto("/learn");
  for (const answer of [/Travel/, /Complete beginner/, /10 min/, /Both, step by step/, /At first, then fade out/]) {
    await page.getByRole("radio", { name: answer }).check();
    await page.getByRole("button", { name: /(Next|Start)$/ }).click();
  }
  await expect(page.getByRole("heading", { name: /Your path is ready/ })).toBeVisible();
  await page.getByRole("link", { name: /Greet someone/ }).first().click();

  await expect(page.getByRole("heading", { name: /Greet someone/ })).toBeVisible();
  await continueStep(page);

  // Notice: Continue stays disabled until the learner attempts the question.
  await expect(page.getByRole("button", { name: /Continue$/ })).toBeDisabled();
  await page.getByRole("button", { name: "Two people say goodbye" }).click();
  await expect(page.getByText(/They are just arriving/)).toBeVisible();
  await page.getByRole("button", { name: "Two people greet each other in the morning" }).click();
  await continueStep(page);

  await expect(page.getByRole("heading", { name: "Greetings come in pairs" })).toBeVisible();
  await continueStep(page);

  await page.getByRole("button", { name: "Hello", exact: true }).click();
  await continueStep(page);

  // Match with native selects.
  for (const [ar, id] of [
    ["مَرْحَبًا", "marhaban"],
    ["صَبَاحُ الْخَيْرِ", "sabah-al-khayr"],
    ["صَبَاحُ النُّورِ", "sabah-an-nur"],
    ["السَّلَامُ عَلَيْكُمْ", "as-salamu-alaykum"],
  ]) {
    await page.getByLabel(ar, { exact: true }).selectOption(id);
  }
  await page.getByRole("button", { name: /Check/ }).click();
  await continueStep(page);

  await page.getByRole("button", { name: /صَبَاحُ النُّورِ/ }).click();
  await continueStep(page);

  await page.getByRole("button", { name: /Close to the model/ }).click();
  await continueStep(page);

  await page.getByRole("button", { name: "وَعَلَيْكُمُ", exact: true }).click();
  await page.getByRole("button", { name: "السَّلَامُ", exact: true }).click();
  await page.getByRole("button", { name: /Check/ }).click();
  await expect(page.getByText("Correct", { exact: true })).toBeVisible();
  await continueStep(page);

  await page.getByRole("button", { name: /وَعَلَيْكُمُ السَّلَامُ/ }).click();
  await expect(page.getByText(/would be understood/)).toBeVisible();
  await page.getByRole("button", { name: /صَبَاحُ النُّورِ!/ }).click();
  await page.getByRole("button", { name: /وَعَلَيْكُمُ السَّلَامُ/ }).click();
  await expect(page.getByText("Got it")).toBeVisible();
  await continueStep(page);

  await expect(page.getByRole("heading", { name: /You can greet someone/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Read your first letters/ })).toBeVisible();

  await page.goto("/progress");
  await expect(page.getByText(/Can greet someone and reply naturally/)).toBeVisible();
});
