import type { Outcome } from "@/lib/srs";

export interface ExerciseResult {
  readonly outcome: Outcome;
  readonly itemIds: readonly string[];
  /** Per-item outcomes when they differ (e.g. matching pairs). */
  readonly perItem?: Readonly<Record<string, Outcome>>;
}

export interface ExerciseProps<T> {
  exercise: T;
  onComplete: (result: ExerciseResult) => void;
}
