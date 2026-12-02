import { describe, expect, test } from "vitest";
import { ITEMS } from "@/content/items";
import { buildQuestion, hash, pickMode, stableShuffle } from "./review";

const item = ITEMS[0];

describe("review question builder", () => {
  test("hash is deterministic", () => {
    expect(hash("abc")).toBe(hash("abc"));
    expect(hash("abc")).not.toBe(hash("abd"));
  });

  test("stableShuffle keeps every value and is repeatable", () => {
    const values = ["a", "b", "c", "d"];
    const once = stableShuffle(values, "s", (v) => v);
    expect([...once].sort()).toEqual(values);
    expect(stableShuffle(values, "s", (v) => v)).toEqual(once);
    expect(values).toEqual(["a", "b", "c", "d"]);
  });

  test("never repeats the last review mode", () => {
    for (const lastMode of ["meaning", "listen", "produce"] as const) {
      for (let i = 0; i < 20; i += 1) {
        expect(pickMode({ box: 1, dueAt: 0, seen: 1, lastReviewedAt: 0, lastMode }, `seed-${i}`)).not.toBe(lastMode);
      }
    }
  });

  test("builds three options with the correct answer included once", () => {
    const question = buildQuestion(item, ITEMS, undefined, "session");
    expect(question.options).toHaveLength(3);
    const correct = question.mode === "produce" ? item.ar : item.meaning;
    expect(question.options[question.answer]).toBe(correct);
    expect(question.options.filter((o) => o === correct)).toHaveLength(1);
  });
});
