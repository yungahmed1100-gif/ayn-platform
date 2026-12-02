import { describe, expect, test } from "vitest";
import { DAY_MS, INTERVAL_DAYS, MAX_BOX, dueItemIds, isDue, nextDueAt, schedule } from "./srs";

const NOW = Date.UTC(2026, 11, 2, 9, 0, 0);

describe("schedule", () => {
  test("a new item enters box 1 and is due in a day, whatever the outcome", () => {
    for (const outcome of ["first-try", "with-support", "shown"] as const) {
      const next = schedule(undefined, outcome, NOW);
      expect(next.box).toBe(1);
      expect(next.dueAt).toBe(NOW + DAY_MS);
      expect(next.seen).toBe(1);
    }
  });

  test("a first-try recall moves the item up one box with a longer interval", () => {
    const start = { box: 2, dueAt: NOW, seen: 3, lastReviewedAt: NOW - DAY_MS };
    const next = schedule(start, "first-try", NOW);
    expect(next.box).toBe(3);
    expect(next.dueAt).toBe(NOW + INTERVAL_DAYS[3] * DAY_MS);
    expect(next.seen).toBe(4);
  });

  test("never goes above the top box", () => {
    const top = { box: MAX_BOX, dueAt: NOW, seen: 9, lastReviewedAt: NOW };
    expect(schedule(top, "first-try", NOW).box).toBe(MAX_BOX);
  });

  test("needing support keeps the box and brings the item back tomorrow", () => {
    const start = { box: 3, dueAt: NOW, seen: 3, lastReviewedAt: NOW };
    const next = schedule(start, "with-support", NOW);
    expect(next.box).toBe(3);
    expect(next.dueAt).toBe(NOW + DAY_MS);
  });

  test("a miss steps back only one box (never resets to zero)", () => {
    const start = { box: 4, dueAt: NOW, seen: 6, lastReviewedAt: NOW };
    expect(schedule(start, "shown", NOW).box).toBe(3);
    const low = { box: 1, dueAt: NOW, seen: 1, lastReviewedAt: NOW };
    expect(schedule(low, "shown", NOW).box).toBe(1);
  });

  test("does not mutate the previous state", () => {
    const start = Object.freeze({ box: 2, dueAt: NOW, seen: 1, lastReviewedAt: NOW });
    expect(() => schedule(start, "first-try", NOW)).not.toThrow();
    expect(start.box).toBe(2);
  });

  test("remembers the review mode when given", () => {
    expect(schedule(undefined, "first-try", NOW, "listen").lastMode).toBe("listen");
  });
});

describe("due helpers", () => {
  const items = {
    a: { box: 1, dueAt: NOW - 1, seen: 1, lastReviewedAt: NOW - DAY_MS },
    b: { box: 2, dueAt: NOW + DAY_MS, seen: 2, lastReviewedAt: NOW },
    c: { box: 3, dueAt: NOW - DAY_MS, seen: 4, lastReviewedAt: NOW - 3 * DAY_MS },
  };

  test("isDue compares against now", () => {
    expect(isDue(items.a, NOW)).toBe(true);
    expect(isDue(items.b, NOW)).toBe(false);
  });

  test("dueItemIds returns the most overdue first", () => {
    expect(dueItemIds(items, NOW)).toEqual(["c", "a"]);
  });

  test("nextDueAt finds the soonest upcoming item, or null", () => {
    expect(nextDueAt(items)).toBe(NOW - DAY_MS);
    expect(nextDueAt({})).toBeNull();
  });
});
