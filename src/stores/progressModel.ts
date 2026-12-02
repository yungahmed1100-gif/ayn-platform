import { z } from "zod";
import { schedule, type Outcome, type ReviewMode } from "@/lib/srs";

export const ProfileSchema = z.object({
  goal: z.enum(["travel", "conversation", "reading", "culture", "heritage", "work", "other"]),
  level: z.enum(["new", "some-phrases", "can-read", "conversational", "unsure"]),
  minutes: z.enum(["5", "10", "20"]),
  variety: z.enum(["msa", "dialect", "combined", "undecided"]),
  script: z.enum(["script-first", "with-transliteration", "transition"]),
});
export type Profile = z.infer<typeof ProfileSchema>;

const ItemProgressSchema = z.object({
  box: z.number().int().min(1).max(5),
  dueAt: z.number(),
  seen: z.number().int().nonnegative(),
  lastReviewedAt: z.number(),
  lastMode: z.enum(["meaning", "listen", "produce"]).optional(),
});

export const ProgressDataSchema = z.object({
  profile: ProfileSchema.nullable(),
  items: z.record(z.string(), ItemProgressSchema),
  lessons: z.record(z.string(), z.object({ completedAt: z.number() })),
  capabilities: z.record(z.string(), z.object({ unlockedAt: z.number() })),
  lastVisitAt: z.number().nullable(),
});
export type ProgressData = z.infer<typeof ProgressDataSchema>;

export const EMPTY_PROGRESS: ProgressData = {
  profile: null,
  items: {},
  lessons: {},
  capabilities: {},
  lastVisitAt: null,
};

export interface ItemResult {
  readonly itemId: string;
  readonly outcome: Outcome;
  readonly mode?: ReviewMode;
}

/** Applies attempt results to the item schedule. When an item appears twice, the weakest outcome wins. */
export function applyResults(data: ProgressData, results: readonly ItemResult[], now: number): ProgressData {
  const rank: Record<Outcome, number> = { shown: 0, "with-support": 1, "first-try": 2 };
  const weakest = new Map<string, ItemResult>();
  for (const result of results) {
    const current = weakest.get(result.itemId);
    if (!current || rank[result.outcome] < rank[current.outcome]) weakest.set(result.itemId, result);
  }
  const updates = Object.fromEntries(
    [...weakest.values()].map((r) => [r.itemId, schedule(data.items[r.itemId], r.outcome, now, r.mode)]),
  );
  return { ...data, items: { ...data.items, ...updates } };
}

/**
 * Records a finished lesson: introduces its items and unlocks its capability.
 * For items already in the review schedule, only struggles count (they bring the item back
 * sooner); easy in-lesson successes never push a review further out, so replaying a lesson
 * can't skip spaced review.
 */
export function completeLesson(
  data: ProgressData,
  lessonKey: string,
  capabilityId: string,
  results: readonly ItemResult[],
  now: number,
): ProgressData {
  const relevant = results.filter((r) => !(r.itemId in data.items) || r.outcome !== "first-try");
  const withItems = applyResults(data, relevant, now);
  return {
    ...withItems,
    lessons: { ...withItems.lessons, [lessonKey]: { completedAt: data.lessons[lessonKey]?.completedAt ?? now } },
    capabilities: {
      ...withItems.capabilities,
      [capabilityId]: { unlockedAt: data.capabilities[capabilityId]?.unlockedAt ?? now },
    },
  };
}

function parseRecord<T>(raw: unknown, schema: z.ZodType<T>): Record<string, T> {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return {};
  return Object.fromEntries(
    Object.entries(raw).flatMap(([key, value]) => {
      const parsed = schema.safeParse(value);
      return parsed.success ? [[key, parsed.data] as const] : [];
    }),
  );
}

/**
 * Validates persisted data field by field: a malformed entry is dropped on its own,
 * so one bad value never wipes the rest of a learner's progress.
 */
export function parsePersisted(raw: unknown): ProgressData {
  const whole = ProgressDataSchema.safeParse(raw);
  if (whole.success) return whole.data;
  const obj = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
  const profile = ProfileSchema.safeParse(obj.profile);
  return {
    profile: profile.success ? profile.data : null,
    items: parseRecord(obj.items, ItemProgressSchema),
    lessons: parseRecord(obj.lessons, z.object({ completedAt: z.number() })),
    capabilities: parseRecord(obj.capabilities, z.object({ unlockedAt: z.number() })),
    lastVisitAt: typeof obj.lastVisitAt === "number" ? obj.lastVisitAt : null,
  };
}

/** How transliteration is shown, derived from the learner's script preference and item mastery. */
export type TranslitMode = "show" | "tap";

export function translitModeFor(profile: Profile | null, box: number | undefined): TranslitMode {
  if (!profile || profile.script === "with-transliteration") return "show";
  if (profile.script === "script-first") return "tap";
  return (box ?? 0) >= 3 ? "tap" : "show";
}
