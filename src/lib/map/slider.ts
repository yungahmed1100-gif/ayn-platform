/** Drag physics for the story slider. Offsets are in track pixels; velocity in px per ms. */

/** How far past an end the track can be pulled, at most. */
const STRETCH = 300;
const STIFFNESS = 0.55;
/** How far ahead a release is projected (ms of momentum). */
const MOMENTUM_MS = 220;

/** Past either end the track gives less and less, like a rubber band. */
export function rubberBand(offset: number, min: number, max: number): number {
  const pull = (over: number) => (1 - 1 / ((over / STRETCH) * STIFFNESS + 1)) * STRETCH;
  if (offset < min) return min - pull(min - offset);
  if (offset > max) return max + pull(offset - max);
  return offset;
}

/** Index of the stop closest to `offset`. */
export function nearestStop(offset: number, stops: readonly number[]): number {
  let best = 0;
  for (let i = 1; i < stops.length; i++) {
    if (Math.abs(stops[i] - offset) < Math.abs(stops[best] - offset)) best = i;
  }
  return best;
}

/**
 * Where a released drag settles: the stop nearest to the offset projected by its momentum,
 * at most one story away from `from` (the story the drag started on), when given.
 */
export function releaseTarget(offset: number, velocity: number, stops: readonly number[], from?: number): number {
  const index = nearestStop(offset + velocity * MOMENTUM_MS, stops);
  if (from === undefined) return index;
  return Math.min(from + 1, Math.max(from - 1, index));
}
