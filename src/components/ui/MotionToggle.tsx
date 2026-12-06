"use client";

import { useSyncExternalStore } from "react";
import { Bi } from "./Bi";

const KEY = "ayn-motion";
/** Fired on window whenever the footer toggle changes; listeners read isMotionPaused(). */
export const MOTION_EVENT = "ayn-motion-change";
const EVENT = MOTION_EVENT;

function apply(paused: boolean) {
  document.documentElement.dataset.motion = paused ? "paused" : "on";
}

if (typeof window !== "undefined") {
  try {
    apply(window.localStorage.getItem(KEY) === "paused");
  } catch {
    // Storage blocked: motion stays on, the toggle still works for this visit.
  }
}

const subscribe = (listener: () => void) => {
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
};
export const isMotionPaused = () => document.documentElement.dataset.motion === "paused";
const isPaused = isMotionPaused;

/** Native button that pauses every looping animation on the site (WCAG 2.2.2). */
export function MotionToggle({ className }: { className?: string }) {
  const paused = useSyncExternalStore(subscribe, isPaused, () => false);

  const toggle = () => {
    const next = !paused;
    apply(next);
    try {
      window.localStorage.setItem(KEY, next ? "paused" : "on");
    } catch {
      // Not saved; still applies now.
    }
    window.dispatchEvent(new Event(EVENT));
  };

  return (
    <button type="button" className={className} aria-pressed={paused} onClick={toggle}>
      <Bi t={paused ? { ar: "شغّل الحركة", en: "Play motion" } : { ar: "أوقف الحركة", en: "Pause motion" }} layout="inline" />
    </button>
  );
}
