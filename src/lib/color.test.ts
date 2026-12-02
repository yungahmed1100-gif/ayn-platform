import { describe, expect, test } from "vitest";
import { contrastRatio, relativeLuminance } from "./color";
import { PALETTE, TEXT_PAIRS } from "./palette";

describe("relativeLuminance", () => {
  test("is 0 for black and 1 for white", () => {
    expect(relativeLuminance("#000000")).toBeCloseTo(0, 5);
    expect(relativeLuminance("#FFFFFF")).toBeCloseTo(1, 5);
  });
});

describe("contrastRatio", () => {
  test("black on white is 21:1", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 1);
  });

  test("is symmetric", () => {
    expect(contrastRatio("#D9A928", "#171613")).toBeCloseTo(contrastRatio("#171613", "#D9A928"), 5);
  });

  test("rejects malformed hex", () => {
    expect(() => contrastRatio("#12", "#fff")).toThrow(/hex/i);
  });
});

describe("brand text pairings meet WCAG 2.2 AA", () => {
  test.each(TEXT_PAIRS)("$fg on $bg ($use)", ({ fg, bg, min }) => {
    expect(contrastRatio(PALETTE[fg], PALETTE[bg])).toBeGreaterThanOrEqual(min);
  });

  test("identity-doc gold-600 is NOT safe for body text on paper (documented fix)", () => {
    expect(contrastRatio(PALETTE["gold-600"], PALETTE["paper-50"])).toBeLessThan(4.5);
  });
});
