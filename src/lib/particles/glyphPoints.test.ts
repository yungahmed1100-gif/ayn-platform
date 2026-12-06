import { describe, expect, it } from "vitest";
import {
  blendPositions,
  collectInk,
  mulberry32,
  pointsFromInk,
  scatterPoints,
  staggerProgress,
} from "./glyphPoints";

/** RGBA buffer with the given pixels fully opaque. */
function rgba(width: number, height: number, opaque: Array<[number, number]>): Uint8ClampedArray {
  const data = new Uint8ClampedArray(width * height * 4);
  for (const [x, y] of opaque) data[(y * width + x) * 4 + 3] = 255;
  return data;
}

describe("mulberry32", () => {
  it("returns the same sequence for the same seed, always in [0, 1)", () => {
    const a = mulberry32(7);
    const b = mulberry32(7);
    for (let i = 0; i < 50; i++) {
      const v = a();
      expect(v).toBe(b());
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
});

describe("collectInk", () => {
  it("keeps only pixels whose alpha reaches the threshold", () => {
    const data = rgba(4, 4, [
      [1, 1],
      [2, 3],
    ]);
    expect(Array.from(collectInk(data, 4, 4, 1))).toEqual([1 * 4 + 1, 3 * 4 + 2]);
  });

  it("skips pixels between steps", () => {
    const data = rgba(4, 4, [
      [1, 1],
      [2, 2],
    ]);
    expect(Array.from(collectInk(data, 4, 4, 2))).toEqual([2 * 4 + 2]);
  });
});

describe("pointsFromInk", () => {
  it("places every point inside the word box, centred on zero", () => {
    const width = 20;
    const height = 10;
    const ink = collectInk(rgba(width, height, [[0, 0], [19, 9], [10, 5]]), width, height, 1);
    const pts = pointsFromInk(ink, width, height, 300, mulberry32(1));
    expect(pts).toHaveLength(900);
    const halfH = height / width / 2;
    for (let i = 0; i < pts.length; i += 3) {
      expect(Math.abs(pts[i])).toBeLessThanOrEqual(0.5);
      expect(Math.abs(pts[i + 1])).toBeLessThanOrEqual(halfH);
    }
  });

  it("falls back to a scattered cloud when there is no ink", () => {
    const pts = pointsFromInk(new Uint32Array(0), 10, 10, 50, mulberry32(2));
    expect(pts).toHaveLength(150);
    expect(pts.some((v) => v !== 0)).toBe(true);
  });
});

describe("scatterPoints", () => {
  it("stays within the given radius", () => {
    const pts = scatterPoints(200, mulberry32(3), 2);
    for (let i = 0; i < pts.length; i += 3) {
      expect(Math.hypot(pts[i], pts[i + 1], pts[i + 2])).toBeLessThanOrEqual(2 + 1e-9);
    }
  });
});

describe("staggerProgress", () => {
  it("runs from 0 to 1 and later seeds start later", () => {
    expect(staggerProgress(0, 0.5)).toBe(0);
    expect(staggerProgress(1, 0.5)).toBe(1);
    expect(staggerProgress(0.3, 0)).toBeGreaterThan(staggerProgress(0.3, 1));
  });

  it("never moves backwards", () => {
    let last = 0;
    for (let p = 0; p <= 1; p += 0.05) {
      const v = staggerProgress(p, 0.4);
      expect(v).toBeGreaterThanOrEqual(last);
      last = v;
    }
  });
});

describe("blendPositions", () => {
  const from = new Float32Array([0, 0, 0, 2, 2, 2]);
  const to = new Float32Array([1, 1, 1, 4, 4, 4]);
  const seeds = new Float32Array([0, 1]);

  it("returns the start at 0 and the target at 1", () => {
    expect(Array.from(blendPositions(from, to, seeds, 0))).toEqual(Array.from(from));
    expect(Array.from(blendPositions(from, to, seeds, 1))).toEqual(Array.from(to));
  });

  it("does not change its inputs", () => {
    blendPositions(from, to, seeds, 0.5);
    expect(Array.from(from)).toEqual([0, 0, 0, 2, 2, 2]);
    expect(Array.from(to)).toEqual([1, 1, 1, 4, 4, 4]);
  });
});
