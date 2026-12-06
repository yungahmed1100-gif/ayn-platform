import { describe, expect, it } from "vitest";
import { nearestStop, releaseTarget, rubberBand } from "./slider";

describe("rubberBand", () => {
  it("leaves offsets inside the range untouched", () => {
    expect(rubberBand(120, 0, 400)).toBe(120);
  });

  it("resists past either end, more the further you pull", () => {
    const a = rubberBand(-100, 0, 400);
    expect(a).toBeLessThan(0);
    expect(a).toBeGreaterThan(-100);
    expect(rubberBand(500, 0, 400)).toBeLessThan(500);
    expect(rubberBand(500, 0, 400)).toBeGreaterThan(400);
  });
});

describe("nearestStop", () => {
  const stops = [0, 1000, 2000, 3000];

  it("picks the closest stop", () => {
    expect(nearestStop(1400, stops)).toBe(1);
    expect(nearestStop(1600, stops)).toBe(2);
  });

  it("clamps to the first and last stops", () => {
    expect(nearestStop(-500, stops)).toBe(0);
    expect(nearestStop(9000, stops)).toBe(3);
  });
});

describe("releaseTarget", () => {
  const stops = [0, 1000, 2000];

  it("a gentle release settles on the nearest story", () => {
    expect(releaseTarget(1100, 0, stops)).toBe(1);
  });

  it("a flick carries on to the next story", () => {
    expect(releaseTarget(1100, 2.5, stops)).toBe(2);
    expect(releaseTarget(900, -2.5, stops)).toBe(0);
  });

  it("never skips more than one story from where the drag started", () => {
    expect(releaseTarget(100, 40, stops, 0)).toBe(1);
  });
});
