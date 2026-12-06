import { describe, expect, it } from "vitest";
import { IDENTITY, applyView, focusView } from "./view";

describe("focusView", () => {
  it("centres the box in the viewport", () => {
    const v = focusView([100, 100, 300, 200], 600, 400, 0, 10);
    const [cx, cy] = applyView(v, 200, 150);
    expect(cx).toBeCloseTo(300);
    expect(cy).toBeCloseTo(200);
  });

  it("fits the larger side and never zooms past the cap", () => {
    expect(focusView([0, 0, 600, 100], 600, 400, 0, 10).s).toBeCloseTo(1);
    expect(focusView([0, 0, 10, 10], 600, 400, 0, 2.4).s).toBe(2.4);
  });
});

describe("applyView", () => {
  it("leaves points alone under the identity view", () => {
    expect(applyView(IDENTITY, 12, 34)).toEqual([12, 34]);
  });
});
