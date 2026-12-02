"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useProgress } from "@/stores/progress";

const subscribe = (listener: () => void) => useProgress.persist.onFinishHydration(listener);
const getSnapshot = () => useProgress.persist.hasHydrated();
const getServerSnapshot = () => false;

/**
 * Progress lives in localStorage, so it is only known after the first client render.
 * Returns false until it has loaded, so pages can show a quiet placeholder instead of
 * flashing the wrong state.
 */
export function useProgressHydrated(): boolean {
  useEffect(() => {
    if (!useProgress.persist.hasHydrated()) void useProgress.persist.rehydrate();
  }, []);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
