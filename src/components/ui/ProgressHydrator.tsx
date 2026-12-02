"use client";

import { useEffect } from "react";
import { useProgress } from "@/stores/progress";
import { useReadingPrefs } from "@/stores/readingPrefs";

/** Loads saved progress from this browser once, after the first render. */
export function ProgressHydrator() {
  useEffect(() => {
    if (!useProgress.persist.hasHydrated()) void useProgress.persist.rehydrate();
    if (!useReadingPrefs.persist.hasHydrated()) void useReadingPrefs.persist.rehydrate();
  }, []);
  return null;
}
