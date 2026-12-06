/**
 * Pure maths behind the hero's particle words: turn a rendered Arabic word into point targets,
 * and blend between two sets of targets. Kept free of WebGL so it can be unit-tested.
 */

export type Rng = () => number;

/** Where in the morph a particle starts moving (0..STAGGER), and how long it takes (SPAN). */
export const STAGGER = 0.4;
export const SPAN = 0.6;

/** Small, fast, seeded PRNG so a word always lands the same way. */
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Indices (y * width + x) of pixels whose alpha reaches `threshold`, sampled every `step` px. */
export function collectInk(
  rgba: ArrayLike<number>,
  width: number,
  height: number,
  step = 2,
  threshold = 128,
): Uint32Array {
  const found: number[] = [];
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const i = y * width + x;
      if (rgba[i * 4 + 3] >= threshold) found.push(i);
    }
  }
  return Uint32Array.from(found);
}

/** A soft spherical cloud: the resting shape before any word, and the fallback with no ink. */
export function scatterPoints(count: number, rng: Rng, radius: number): Float32Array {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = rng() * 2 - 1;
    const theta = rng() * Math.PI * 2;
    const r = radius * Math.cbrt(rng());
    const s = Math.sqrt(1 - u * u);
    out[i * 3] = r * s * Math.cos(theta);
    out[i * 3 + 1] = r * s * Math.sin(theta);
    out[i * 3 + 2] = r * u;
  }
  return out;
}

const JITTER_Z = 0.04;

/**
 * `count` xyz targets on the inked pixels. x spans [-0.5, 0.5] (the canvas width is 1 unit),
 * y keeps the canvas aspect ratio, z gets a hair of depth so the word reads as a 3D object.
 */
export function pointsFromInk(
  ink: Uint32Array,
  width: number,
  height: number,
  count: number,
  rng: Rng,
): Float32Array {
  if (ink.length === 0) return scatterPoints(count, rng, 0.5);
  const out = new Float32Array(count * 3);
  const halfH = height / width / 2;
  for (let i = 0; i < count; i++) {
    const pixel = ink[Math.floor(rng() * ink.length)];
    const px = (pixel % width) + rng();
    const py = Math.floor(pixel / width) + rng();
    out[i * 3] = Math.min(0.5, Math.max(-0.5, px / width - 0.5));
    // Canvas y grows downwards; world y grows upwards.
    out[i * 3 + 1] = Math.min(halfH, Math.max(-halfH, halfH - py / width));
    out[i * 3 + 2] = (rng() * 2 - 1) * JITTER_Z;
  }
  return out;
}

/** Per-particle progress: each particle leaves at its own moment, so words dissolve in waves. */
export function staggerProgress(progress: number, seed: number): number {
  const start = seed * STAGGER;
  const t = Math.min(1, Math.max(0, (progress - start) / SPAN));
  return t * t * (3 - 2 * t);
}

/** Where every particle is at `progress` (mirrors the vertex shader, minus the swirl). New array. */
export function blendPositions(
  from: Float32Array,
  to: Float32Array,
  seeds: Float32Array,
  progress: number,
): Float32Array {
  const out = new Float32Array(from.length);
  for (let i = 0; i < seeds.length; i++) {
    const p = staggerProgress(progress, seeds[i]);
    for (let k = 0; k < 3; k++) {
      const j = i * 3 + k;
      out[j] = from[j] + (to[j] - from[j]) * p;
    }
  }
  return out;
}
