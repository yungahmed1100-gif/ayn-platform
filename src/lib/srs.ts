/**
 * Spaced retrieval, Leitner style. Deliberately gentle: a miss steps back one box,
 * it never resets an item to zero (no punitive loss mechanics).
 */
export const DAY_MS = 24 * 60 * 60 * 1000;
export const MIN_BOX = 1;
export const MAX_BOX = 5;

/** Days until the next review once an item reaches a box. */
export const INTERVAL_DAYS: Readonly<Record<number, number>> = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 };

export type Outcome = "first-try" | "with-support" | "shown";
export type ReviewMode = "meaning" | "listen" | "produce";

export interface ItemProgress {
  readonly box: number;
  readonly dueAt: number;
  readonly seen: number;
  readonly lastReviewedAt: number;
  readonly lastMode?: ReviewMode;
}

function clampBox(box: number): number {
  return Math.min(MAX_BOX, Math.max(MIN_BOX, box));
}

function nextBox(previous: ItemProgress | undefined, outcome: Outcome): number {
  if (!previous) return MIN_BOX;
  if (outcome === "first-try") return clampBox(previous.box + 1);
  if (outcome === "with-support") return previous.box;
  return clampBox(previous.box - 1);
}

/** Returns the item's new schedule after an attempt. Pure: never mutates `previous`. */
export function schedule(
  previous: ItemProgress | undefined,
  outcome: Outcome,
  now: number,
  mode?: ReviewMode,
): ItemProgress {
  const box = nextBox(previous, outcome);
  const days = previous && outcome === "first-try" ? INTERVAL_DAYS[box] : 1;
  return {
    box,
    dueAt: now + days * DAY_MS,
    seen: (previous?.seen ?? 0) + 1,
    lastReviewedAt: now,
    lastMode: mode ?? previous?.lastMode,
  };
}

export function isDue(item: ItemProgress, now: number): boolean {
  return item.dueAt <= now;
}

/** Ids of items due for review, most overdue first. */
export function dueItemIds(items: Readonly<Record<string, ItemProgress>>, now: number): string[] {
  return Object.entries(items)
    .filter(([, item]) => isDue(item, now))
    .sort(([, a], [, b]) => a.dueAt - b.dueAt)
    .map(([id]) => id);
}

/** The earliest due time across all items, or null when nothing has been learned. */
export function nextDueAt(items: Readonly<Record<string, ItemProgress>>): number | null {
  const times = Object.values(items).map((item) => item.dueAt);
  return times.length === 0 ? null : Math.min(...times);
}
