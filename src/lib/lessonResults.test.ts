import { describe, expect, test } from "vitest";
import { LESSONS } from "@/content";
import { isReadingStep, itemsToRevisit, stageOf, toItemResults } from "./lessonResults";

const lesson = LESSONS[0];

describe("toItemResults", () => {
  test("uses per-item outcomes when provided and introduces unpractised new items", () => {
    const results = toItemResults(lesson, [
      { outcome: "with-support", itemIds: ["marhaban", "sabah-al-khayr"], perItem: { marhaban: "first-try", "sabah-al-khayr": "with-support" } },
      { outcome: "shown", itemIds: ["wa-alaykum-as-salam"] },
    ]);
    expect(results).toContainEqual({ itemId: "marhaban", outcome: "first-try" });
    expect(results).toContainEqual({ itemId: "sabah-al-khayr", outcome: "with-support" });
    expect(results).toContainEqual({ itemId: "wa-alaykum-as-salam", outcome: "shown" });
    expect(results).toContainEqual({ itemId: "sabah-an-nur", outcome: "with-support" });
  });
});

describe("itemsToRevisit", () => {
  test("lists items that needed support, once", () => {
    expect(
      itemsToRevisit([
        { itemId: "a", outcome: "first-try" },
        { itemId: "b", outcome: "shown" },
        { itemId: "b", outcome: "with-support" },
      ]),
    ).toEqual(["b"]);
  });
});

describe("stages", () => {
  test("maps steps to learner-facing stage names", () => {
    expect(lesson.steps.map(stageOf)).toEqual([
      "Notice",
      "Understand",
      "Try it",
      "Try it",
      "Try it",
      "Try it",
      "Recall",
      "Use it",
    ]);
    expect(isReadingStep(lesson.steps[1])).toBe(true);
    expect(isReadingStep(lesson.steps[0])).toBe(false);
  });

  test("a task exercise is labelled Use it", () => {
    const task = LESSONS[1].steps.find((s) => s.kind === "exercise" && s.stage === "task");
    expect(task && stageOf(task)).toBe("Use it");
  });
});
