import { beforeEach, describe, expect, test } from "vitest";
import { useProgress } from "./progress";
import { useReadingPrefs } from "./readingPrefs";
import { EMPTY_PROGRESS } from "./progressModel";

const NOW = Date.UTC(2026, 11, 2);

beforeEach(() => {
  localStorage.clear();
  useProgress.getState().reset();
});

describe("progress store", () => {
  test("stores the profile, finishes lessons and records reviews", () => {
    const store = useProgress.getState();
    store.setProfile({ goal: "travel", level: "new", minutes: "10", variety: "msa", script: "transition" });
    store.finishLesson("u/l", "greet", [{ itemId: "marhaban", outcome: "first-try" }], NOW);
    store.recordReview([{ itemId: "marhaban", outcome: "first-try", mode: "listen" }], NOW + 1);
    store.markVisit(NOW);
    const state = useProgress.getState();
    expect(state.profile?.goal).toBe("travel");
    expect(state.capabilities.greet).toBeDefined();
    expect(state.items.marhaban.box).toBe(2);
    expect(state.items.marhaban.lastMode).toBe("listen");
    expect(state.lastVisitAt).toBe(NOW);
  });

  test("persists to localStorage and rehydrates validated data", async () => {
    useProgress.getState().markVisit(NOW);
    expect(JSON.parse(localStorage.getItem("ayn-progress")!).state.lastVisitAt).toBe(NOW);
    localStorage.setItem("ayn-progress", JSON.stringify({ state: { items: "corrupt" }, version: 1 }));
    await useProgress.persist.rehydrate();
    expect(useProgress.getState().items).toEqual(EMPTY_PROGRESS.items);
  });

  test("reset clears everything", () => {
    useProgress.getState().markVisit(NOW);
    useProgress.getState().reset();
    expect(useProgress.getState().lastVisitAt).toBeNull();
  });
});

describe("reading preferences", () => {
  test("toggles vowel marks and ignores malformed stored values", async () => {
    const start = useReadingPrefs.getState().harakat;
    useReadingPrefs.getState().toggleHarakat();
    expect(useReadingPrefs.getState().harakat).toBe(!start);
    localStorage.setItem("ayn-reading", JSON.stringify({ state: { harakat: "yes" }, version: 0 }));
    await useReadingPrefs.persist.rehydrate();
    expect(typeof useReadingPrefs.getState().harakat).toBe("boolean");
  });
});
