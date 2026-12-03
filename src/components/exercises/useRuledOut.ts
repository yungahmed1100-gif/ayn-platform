"use client";

import { useCallback, useState } from "react";

/** Wrong options the learner has already tried: they stay visible, crossed out, so the choice narrows. */
export function useRuledOut() {
  const [ruledOut, setRuledOut] = useState<ReadonlySet<number>>(() => new Set());
  const ruleOut = useCallback((index: number) => setRuledOut((prev) => new Set([...prev, index])), []);
  const clear = useCallback(() => setRuledOut(new Set()), []);
  return { ruledOut, ruleOut, clear };
}
