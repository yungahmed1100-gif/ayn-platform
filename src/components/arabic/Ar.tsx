"use client";

import { stripHarakat } from "@/lib/arabic";
import { useReadingPrefs } from "@/stores/readingPrefs";
import styles from "./Arabic.module.css";

interface ArProps {
  children: string;
  /** Keep vowel marks even when the learner has switched them off (e.g. when teaching them). */
  keepHarakat?: boolean;
  className?: string;
}

/** Inline Arabic inside English text, isolated so bidirectional text never scrambles. */
export function Ar({ children, keepHarakat = false, className }: ArProps) {
  const harakat = useReadingPrefs((state) => state.harakat);
  const text = harakat || keepHarakat ? children : stripHarakat(children);
  return (
    <bdi lang="ar" dir="rtl" className={[styles.inline, className].filter(Boolean).join(" ")}>
      {text}
    </bdi>
  );
}
