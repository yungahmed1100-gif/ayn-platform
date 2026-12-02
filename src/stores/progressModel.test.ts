import { describe, expect, test } from "vitest";
import { DAY_MS } from "@/lib/srs";
import {
  EMPTY_PROGRESS,
  applyResults,
  completeLesson,
  parsePersisted,
  translitModeFor,
  type Profile,
} from "./progressModel";

const NOW = Date.UTC(2026, 11, 2);
const profile = (script: Profile["script"]): Profile => ({
  goal: "travel",
  level: "new",
  minutes: "10",
  variety: "msa",
  script,
});

describe("applyResults", () => {
  test("schedules each item and keeps the weakest outcome when an item repeats", () => {
    const seeded = applyResults(EMPTY_PROGRESS, [{ itemId: "a", outcome: "first-try" }], NOW);
    const next = applyResults(
      seeded,
      [
        { itemId: "a", outcome: "first-try" },
        { itemId: "a", outcome: "shown" },
        { itemId: "b", outcome: "with-support" },
      ],
      NOW + DAY_MS,
    );
    expect(next.items.a.box).toBe(1);
    expect(next.items.b.box).toBe(1);
    expect(seeded.items.b).toBeUndefined();
  });
});

describe("completeLesson", () => {
  test("unlocks the capability and keeps the first completion date on repeat", () => {
    const once = completeLesson(EMPTY_PROGRESS, "u/l", "greet", [{ itemId: "a", outcome: "first-try" }], NOW);
    expect(once.capabilities.greet.unlockedAt).toBe(NOW);
    expect(once.lessons["u/l"].completedAt).toBe(NOW);
    const twice = completeLesson(once, "u/l", "greet", [], NOW + DAY_MS);
    expect(twice.lessons["u/l"].completedAt).toBe(NOW);
    expect(twice.capabilities.greet.unlockedAt).toBe(NOW);
  });
});

describe("parsePersisted", () => {
  test("accepts valid data", () => {
    const data = { ...EMPTY_PROGRESS, lastVisitAt: NOW };
    expect(parsePersisted(data)).toEqual(data);
  });

  test("falls back to a clean start on malformed data", () => {
    expect(parsePersisted({ items: "nope" })).toEqual(EMPTY_PROGRESS);
    expect(parsePersisted(null)).toEqual(EMPTY_PROGRESS);
  });
});

describe("translitModeFor", () => {
  test("shows transliteration by default and for learners who asked for it", () => {
    expect(translitModeFor(null, 5)).toBe("show");
    expect(translitModeFor(profile("with-transliteration"), 5)).toBe("show");
  });

  test("puts it behind a tap for script-first learners", () => {
    expect(translitModeFor(profile("script-first"), undefined)).toBe("tap");
  });

  test("fades it out as an item becomes familiar on the transition plan", () => {
    expect(translitModeFor(profile("transition"), 2)).toBe("show");
    expect(translitModeFor(profile("transition"), 3)).toBe("tap");
  });
});

describe("replaying a lesson", () => {
  test("easy successes on known items don't push their review further out", () => {
    const first = completeLesson(EMPTY_PROGRESS, "u/l", "greet", [{ itemId: "a", outcome: "first-try" }], NOW);
    const replay = completeLesson(first, "u/l", "greet", [{ itemId: "a", outcome: "first-try" }], NOW + 1000);
    expect(replay.items.a).toEqual(first.items.a);
  });

  test("struggles on known items still bring them back sooner", () => {
    const seeded = { ...EMPTY_PROGRESS, items: { a: { box: 4, dueAt: NOW + 10 * DAY_MS, seen: 5, lastReviewedAt: NOW } } };
    const replay = completeLesson(seeded, "u/l", "greet", [{ itemId: "a", outcome: "shown" }], NOW);
    expect(replay.items.a.box).toBe(3);
    expect(replay.items.a.dueAt).toBe(NOW + DAY_MS);
  });
});

describe("parsePersisted is lenient per field", () => {
  test("drops only the malformed entries", () => {
    const parsed = parsePersisted({
      profile: { goal: "nonsense" },
      items: { good: { box: 2, dueAt: 1, seen: 1, lastReviewedAt: 1 }, bad: { box: 99 } },
      lessons: { "u/l": { completedAt: 5 } },
      capabilities: "oops",
      lastVisitAt: "yesterday",
    });
    expect(Object.keys(parsed.items)).toEqual(["good"]);
    expect(parsed.lessons["u/l"].completedAt).toBe(5);
    expect(parsed.profile).toBeNull();
    expect(parsed.capabilities).toEqual({});
    expect(parsed.lastVisitAt).toBeNull();
  });
});
