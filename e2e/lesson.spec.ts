import { expect, test } from "@playwright/test";
import { continueStep } from "./helpers";

test("onboarding, then lesson 1 end to end, then the capability appears in progress", async ({ page }) => {
  await page.goto("/learn");

  // Diagnosis: one question at a time.
  for (const answer of [/^Travel/, /^Complete beginner/, /^About 10 minutes/, /^Both, step by step/, /^Ease me in/]) {
    await page.getByRole("radio", { name: answer }).check();
    await page.getByRole("button", { name: /^(Next|Build my path)/ }).click();
  }
  await expect(page.getByRole("heading", { name: "Your path is ready." })).toBeVisible();
  await page.getByRole("link", { name: /Start lesson 1/ }).click();

  // A. Outcome
  await expect(page.getByRole("heading", { name: /You can greet someone/ })).toBeVisible();
  await continueStep(page);

  // B. Notice: Continue stays disabled until the learner attempts the question.
  await expect(page.getByRole("button", { name: /^Continue/ })).toBeDisabled();
  await page.getByRole("button", { name: "Two people say goodbye" }).click();
  await expect(page.getByText(/They are just arriving/)).toBeVisible();
  await page.getByRole("button", { name: "Two people greet each other in the morning" }).click();
  await continueStep(page);

  // C. Clarify
  await expect(page.getByRole("heading", { name: "Greetings come in pairs" })).toBeVisible();
  await continueStep(page);

  // D. Practice: listen and choose
  await page.getByRole("button", { name: "Hello", exact: true }).click();
  await continueStep(page);

  // Match pairs
  const pairs: Array<[string, string]> = [
    ["مَرْحَبًا", "Hello"],
    ["صَبَاحُ الْخَيْرِ", "Good morning"],
    ["صَبَاحُ النُّورِ", "Good morning (reply; lit. morning of light)"],
    ["السَّلَامُ عَلَيْكُمْ", "Hello (lit. peace be upon you)"],
  ];
  for (const [ar, meaning] of pairs) {
    await page.getByRole("list", { name: "Arabic" }).getByRole("button", { name: ar, exact: true }).click();
    await page.getByRole("list", { name: "Meanings" }).getByRole("button", { name: meaning, exact: true }).click();
  }
  await expect(page.getByText("All matched")).toBeVisible();
  await continueStep(page);

  // Natural reply
  await page.getByRole("button", { name: /صَبَاحُ النُّورِ/ }).click();
  await continueStep(page);

  // Speak: self-assessed, never auto-graded
  await page.getByRole("button", { name: "Close to the model" }).click();
  await continueStep(page);

  // E. Retrieval: build the reply
  await page.getByRole("button", { name: "وَعَلَيْكُمُ", exact: true }).click();
  await page.getByRole("button", { name: "السَّلَامُ", exact: true }).click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("That's it")).toBeVisible();
  await continueStep(page);

  // F. Role-play
  await page.getByRole("button", { name: /وَعَلَيْكُمُ السَّلَامُ/ }).click();
  await expect(page.getByText(/Here, صَبَاحُ النُّورِ sounds more natural/)).toBeVisible();
  await page.getByRole("button", { name: /صَبَاحُ النُّورِ!/ }).click();
  await page.getByRole("button", { name: /وَعَلَيْكُمُ السَّلَامُ/ }).click();
  await expect(page.getByText("Scene complete")).toBeVisible();
  await continueStep(page);

  // G/H. Wrap-up
  await expect(page.getByRole("heading", { name: /You can greet someone and reply naturally/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Next: Read your first letters/ })).toBeVisible();

  await page.goto("/progress");
  await expect(page.getByText("greet someone and reply naturally to common greetings.")).toBeVisible();
});
