import { describe, expect, test } from "vitest";
import { ITEMS, findItem, getItem } from "./items";
import { ALL_CAPABILITIES, LESSONS, UNITS, getCapability, getLesson, lessonHref, lessonsInUnit, nextLesson } from "./index";
import type { Exercise, Step } from "./schema";

function referencedItemIds(step: Step): string[] {
  const fromExercise = (exercise: Exercise): string[] => {
    if ("itemId" in exercise) return [exercise.itemId];
    if ("itemIds" in exercise) return exercise.itemIds;
    return [];
  };
  switch (step.kind) {
    case "notice":
      return fromExercise(step.question);
    case "clarify":
      return step.itemIds;
    case "exercise":
      return fromExercise(step.exercise);
    case "roleplay":
      return step.roleplay.itemIds;
    default:
      return [];
  }
}

describe("curriculum content", () => {
  test("item ids are unique", () => {
    const ids = ITEMS.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test("every Arabic item is flagged for native review until signed off", () => {
    for (const item of ITEMS) expect(item.reviewStatus).toBe("needs-native-review");
  });

  test("every lesson references only known items", () => {
    for (const lesson of LESSONS) {
      for (const id of lesson.newItemIds) expect(findItem(id), `${lesson.slug}: ${id}`).toBeDefined();
      for (const step of lesson.steps) {
        for (const id of referencedItemIds(step)) expect(findItem(id), `${lesson.slug}: ${id}`).toBeDefined();
      }
    }
  });

  test("every lesson follows the architecture: notice first, clarify, attempt, retrieval and a task", () => {
    for (const lesson of LESSONS) {
      const kinds = lesson.steps.map((step) => step.kind);
      expect(kinds[0], lesson.slug).toBe("notice");
      expect(kinds, lesson.slug).toContain("clarify");
      expect(
        lesson.steps.some((step) => step.kind === "exercise" && step.stage === "retrieval"),
        `${lesson.slug} retrieval`,
      ).toBe(true);
      expect(
        lesson.steps.some((step) => step.kind === "roleplay" || (step.kind === "exercise" && step.stage === "task")),
        `${lesson.slug} task`,
      ).toBe(true);
    }
  });

  test("choice answers point at an existing option", () => {
    for (const lesson of LESSONS) {
      for (const step of lesson.steps) {
        const exercise = step.kind === "exercise" ? step.exercise : step.kind === "notice" ? step.question : null;
        if (exercise && (exercise.type === "choose" || exercise.type === "listen-choose")) {
          expect(exercise.answer, lesson.slug).toBeLessThan(exercise.options.length);
        }
      }
    }
  });

  test("every role-play turn has exactly one natural choice", () => {
    for (const lesson of LESSONS) {
      for (const step of lesson.steps) {
        if (step.kind !== "roleplay") continue;
        for (const turn of step.roleplay.turns) expect(turn.choices.filter((c) => c.ok)).toHaveLength(1);
      }
    }
  });

  test("lessons unlock capabilities that exist in the path", () => {
    for (const lesson of LESSONS) expect(getCapability(lesson.capabilityId), lesson.slug).toBeDefined();
  });

  test("capabilities are phrased as what the learner can do", () => {
    for (const capability of ALL_CAPABILITIES) expect(capability.text.startsWith("Can ")).toBe(true);
  });

  test("the first unit is available and lists its lessons in order", () => {
    const [first] = UNITS;
    expect(first.available).toBe(true);
    expect(lessonsInUnit(first).map((l) => l.slug)).toEqual(first.lessonSlugs);
  });

  test("lookup helpers", () => {
    const lesson = getLesson("first-conversations", "greet-someone");
    expect(lesson).toBeDefined();
    expect(lessonHref(lesson!)).toBe("/learn/first-conversations/greet-someone");
    expect(nextLesson(lesson!)?.slug).toBe("first-letters");
    expect(nextLesson(LESSONS[LESSONS.length - 1])).toBeUndefined();
    expect(getLesson("nope", "nope")).toBeUndefined();
    expect(() => getItem("missing")).toThrow(/Unknown item/);
  });
});
