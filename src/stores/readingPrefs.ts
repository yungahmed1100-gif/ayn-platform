"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface ReadingPrefs {
  /** Show vowel marks (harakat). Beginners start with them on. */
  harakat: boolean;
  toggleHarakat: () => void;
}

export const useReadingPrefs = create<ReadingPrefs>()(
  persist(
    (set) => ({
      harakat: true,
      toggleHarakat: () => set((state) => ({ harakat: !state.harakat })),
    }),
    {
      name: "ayn-reading",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ harakat }) => ({ harakat }),
      merge: (persisted, current) => {
        const value = (persisted as { harakat?: unknown } | null)?.harakat;
        return { ...current, harakat: typeof value === "boolean" ? value : current.harakat };
      },
    },
  ),
);
