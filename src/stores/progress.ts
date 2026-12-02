"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  EMPTY_PROGRESS,
  applyResults,
  completeLesson,
  parsePersisted,
  type ItemResult,
  type Profile,
  type ProgressData,
} from "./progressModel";

interface ProgressActions {
  setProfile: (profile: Profile) => void;
  finishLesson: (lessonKey: string, capabilityId: string, results: readonly ItemResult[], now: number) => void;
  recordReview: (results: readonly ItemResult[], now: number) => void;
  markVisit: (now: number) => void;
  reset: () => void;
}

export type ProgressStore = ProgressData & ProgressActions;

const STORAGE_KEY = "ayn-progress";

export const useProgress = create<ProgressStore>()(
  persist(
    (set) => ({
      ...EMPTY_PROGRESS,
      setProfile: (profile) => set({ profile }),
      finishLesson: (lessonKey, capabilityId, results, now) =>
        set((state) => completeLesson(state, lessonKey, capabilityId, results, now)),
      recordReview: (results, now) => set((state) => applyResults(state, results, now)),
      markVisit: (now) => set({ lastVisitAt: now }),
      reset: () => set({ ...EMPTY_PROGRESS }),
    }),
    {
      name: STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ profile, items, lessons, capabilities, lastVisitAt }) => ({
        profile,
        items,
        lessons,
        capabilities,
        lastVisitAt,
      }),
      merge: (persisted, current) => ({ ...current, ...parsePersisted(persisted) }),
    },
  ),
);
