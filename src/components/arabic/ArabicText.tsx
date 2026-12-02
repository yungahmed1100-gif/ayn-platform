"use client";

import { useId, useState } from "react";
import { stripHarakat } from "@/lib/arabic";
import { translitModeFor } from "@/stores/progressModel";
import { useProgress } from "@/stores/progress";
import { useReadingPrefs } from "@/stores/readingPrefs";
import { AudioControls } from "./AudioControls";
import styles from "./Arabic.module.css";

interface ArabicTextProps {
  ar: string;
  translit?: string;
  meaning?: string;
  /** Review item id: lets transliteration fade as the item becomes familiar. */
  itemId?: string;
  size?: "md" | "lg" | "xl";
  audio?: boolean;
  /** Force transliteration on or behind a tap regardless of preference. */
  translitMode?: "show" | "tap" | "hide";
  /** Shown above the text, e.g. the speaker's name. */
  label?: string;
  className?: string;
}

/**
 * The three-layer model: Arabic script first, then pronunciation support, then meaning.
 * Each layer is visually separate; transliteration is scaffolding, not a substitute.
 */
export function ArabicText({
  ar,
  translit,
  meaning,
  itemId,
  size = "md",
  audio = true,
  translitMode,
  label,
  className,
}: ArabicTextProps) {
  const harakat = useReadingPrefs((state) => state.harakat);
  const profile = useProgress((state) => state.profile);
  const box = useProgress((state) => (itemId ? state.items[itemId]?.box : undefined));
  const [revealed, setRevealed] = useState(false);
  const translitId = useId();
  const mode = translitMode ?? translitModeFor(profile, box);
  const shown = harakat ? ar : stripHarakat(ar);

  return (
    <div className={[styles.block, styles[size], className].filter(Boolean).join(" ")}>
      {label ? <p className={styles.label}>{label}</p> : null}
      <div className={styles.row}>
        <p lang="ar" dir="rtl" className={styles.script}>
          {shown}
        </p>
        {audio ? <AudioControls text={ar} compact={size === "md"} /> : null}
      </div>
      {translit && mode === "show" ? <p className={styles.translit}>{translit}</p> : null}
      {translit && mode === "tap" ? (
        revealed ? (
          <p className={styles.translit} id={translitId}>
            {translit}
          </p>
        ) : (
          <button type="button" className={styles.reveal} onClick={() => setRevealed(true)}>
            Show pronunciation
          </button>
        )
      ) : null}
      {meaning ? <p className={styles.meaning}>{meaning}</p> : null}
    </div>
  );
}
