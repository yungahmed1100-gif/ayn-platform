"use client";

import { useSyncExternalStore } from "react";

const TICK_MS = 60_000;
let current: number | null = null;

function subscribe(onChange: () => void): () => void {
  current = Date.now();
  const id = window.setInterval(() => {
    current = Date.now();
    onChange();
  }, TICK_MS);
  return () => window.clearInterval(id);
}

function getSnapshot(): number {
  current ??= Date.now();
  return current;
}

const getServerSnapshot = (): null => null;

/**
 * The current time on the client (refreshed each minute), null during server rendering,
 * so prerendered HTML never bakes in a timestamp.
 */
export function useNow(): number | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
