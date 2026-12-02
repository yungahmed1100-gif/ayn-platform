"use client";

import { useCallback, useState } from "react";
import type { Outcome } from "@/lib/srs";

export type AttemptState = "idle" | "retry" | "solved" | "shown";

/**
 * Support ladder state for one item (agent.md §3): each miss unlocks more support
 * (hint → narrower choices → the model). Misses never subtract anything.
 */
export function useAttempts() {
  const [misses, setMisses] = useState(0);
  const [state, setState] = useState<AttemptState>("idle");

  const miss = useCallback(() => {
    setMisses((m) => m + 1);
    setState("retry");
  }, []);
  const solve = useCallback(() => setState("solved"), []);
  const reveal = useCallback(() => setState("shown"), []);
  const reset = useCallback(() => {
    setMisses(0);
    setState("idle");
  }, []);

  const done = state === "solved" || state === "shown";
  const outcome: Outcome = state === "shown" ? "shown" : misses === 0 ? "first-try" : "with-support";

  return { misses, state, done, outcome, miss, solve, reveal, reset };
}
