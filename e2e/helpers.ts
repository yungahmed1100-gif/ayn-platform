import type { Page } from "@playwright/test";

export const PROFILE = {
  goal: "travel",
  level: "new",
  minutes: "10",
  variety: "msa",
  script: "transition",
} as const;

/** Seeds saved progress once, before the app first loads (later navigations keep real progress). */
export async function seedProgress(page: Page, state: Record<string, unknown>): Promise<void> {
  await page.addInitScript((value) => {
    if (window.sessionStorage.getItem("ayn-seeded")) return;
    window.sessionStorage.setItem("ayn-seeded", "1");
    window.localStorage.setItem("ayn-progress", JSON.stringify({ state: value, version: 1 }));
  }, state);
}

export async function continueStep(page: Page): Promise<void> {
  await page.getByRole("button", { name: /^(Continue|Finish lesson|Start)/ }).click();
}
