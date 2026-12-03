import { describe, expect, it } from "vitest";
import { stripHarakat } from "@/lib/arabic";
import { LETTER_SHAPES } from "./letterShapes";

/** Letters that never join the letter after them. */
const NON_JOINING = new Set(["ا", "د", "ذ", "ر", "ز", "و"]);

describe("letter shape examples", () => {
  it.each(LETTER_SHAPES)("each $letter example puts the letter where it says", ({ letter, examples }) => {
    const { initial, medial, final } = examples;

    expect(initial.bare.startsWith(letter)).toBe(true);
    expect(final.bare.endsWith(letter)).toBe(true);
    expect(NON_JOINING.has(final.bare.at(-2) ?? "")).toBe(false);

    const i = medial.bare.indexOf(letter);
    expect(i).toBeGreaterThan(0);
    expect(i).toBeLessThan(medial.bare.length - 1);
    expect(NON_JOINING.has(medial.bare[i - 1])).toBe(false);
  });

  it.each(LETTER_SHAPES)("$letter examples match their bare spelling", ({ examples }) => {
    for (const ex of Object.values(examples)) {
      expect(stripHarakat(ex.ar)).toBe(ex.bare);
    }
  });
});
