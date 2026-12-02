import type { Lesson, Step } from "@/content/schema";
import type { ExerciseResult } from "@/components/exercises/types";
import type { ItemResult } from "@/stores/progressModel";

/** Expands exercise results into per-item results, and introduces any new item not yet practised. */
export function toItemResults(lesson: Lesson, results: readonly ExerciseResult[]): ItemResult[] {
  const fromExercises = results.flatMap((result) =>
    result.itemIds.map((itemId) => ({ itemId, outcome: result.perItem?.[itemId] ?? result.outcome })),
  );
  const practised = new Set(fromExercises.map((r) => r.itemId));
  const introduced = lesson.newItemIds
    .filter((id) => !practised.has(id))
    .map((itemId) => ({ itemId, outcome: "with-support" as const }));
  return [...fromExercises, ...introduced];
}

/** Items that needed support or were shown: candidates for "worth another look". */
export function itemsToRevisit(results: readonly ItemResult[]): string[] {
  return [...new Set(results.filter((r) => r.outcome !== "first-try").map((r) => r.itemId))];
}

export type StageLabel = "Notice" | "Understand" | "Try it" | "Recall" | "Use it";

export function stageOf(step: Step): StageLabel {
  switch (step.kind) {
    case "notice":
      return "Notice";
    case "clarify":
    case "letters":
      return "Understand";
    case "roleplay":
      return "Use it";
    case "exercise":
      return step.stage === "retrieval" ? "Recall" : step.stage === "task" ? "Use it" : "Try it";
  }
}

/** Steps that are complete as soon as they are read (no attempt required). */
export function isReadingStep(step: Step): boolean {
  return step.kind === "clarify" || step.kind === "letters";
}
