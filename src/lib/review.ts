import type { Item } from "@/content/schema";
import type { ItemProgress, ReviewMode } from "./srs";

export interface ReviewQuestion {
  readonly item: Item;
  readonly mode: ReviewMode;
  /** Option labels: English meanings for meaning/listen, Arabic for produce. */
  readonly options: readonly string[];
  readonly answer: number;
}

const MODES: readonly ReviewMode[] = ["meaning", "listen", "produce"];

/** Small deterministic hash so shuffles are stable between server and client renders. */
export function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function stableShuffle<T>(values: readonly T[], seed: string, key: (v: T) => string): T[] {
  return [...values].sort((a, b) => hash(seed + key(a)) - hash(seed + key(b)));
}

/** Pick a mode different from the one used last time, so the item is met in a changed context. */
export function pickMode(progress: ItemProgress | undefined, seed: string): ReviewMode {
  const options = MODES.filter((mode) => mode !== progress?.lastMode);
  return options[hash(seed) % options.length];
}

/** Builds one review question with two distractors (unique labels) drawn from the rest of the bank. */
export function buildQuestion(
  item: Item,
  bank: readonly Item[],
  progress: ItemProgress | undefined,
  seed: string,
): ReviewQuestion {
  const mode = pickMode(progress, `${seed}:${item.id}`);
  const label = (i: Item) => (mode === "produce" ? i.ar : i.meaning);
  const seen = new Set([label(item)]);
  const distractors = stableShuffle(
    bank.filter((other) => other.id !== item.id),
    `${seed}:${item.id}:d`,
    (i) => i.id,
  )
    .filter((other) => !seen.has(label(other)) && Boolean(seen.add(label(other))))
    .slice(0, 2);
  const options = stableShuffle([item, ...distractors], `${seed}:${item.id}:o`, (i) => i.id);
  return { item, mode, options: options.map(label), answer: options.findIndex((o) => o.id === item.id) };
}
