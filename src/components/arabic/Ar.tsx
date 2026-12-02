"use client";

import { stripHarakat } from "@/lib/arabic";
import { useReadingPrefs } from "@/stores/readingPrefs";
import styles from "./Arabic.module.css";

/** Inline Arabic inside English text, isolated so mixed-direction text never scrambles. */
export function Ar({ children }: { children: string }) {
  const harakat = useReadingPrefs((state) => state.harakat);
  return (
    <bdi lang="ar" className={styles.inline}>
      {harakat ? children : stripHarakat(children)}
    </bdi>
  );
}
