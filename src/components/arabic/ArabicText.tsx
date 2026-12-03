"use client";

import { useState } from "react";
import { stripHarakat } from "@/lib/arabic";
import { UI } from "@/lib/uiText";
import { translitModeFor } from "@/stores/progressModel";
import { useProgress } from "@/stores/progress";
import { useReadingPrefs } from "@/stores/readingPrefs";
import { Bi } from "@/components/ui/Bi";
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
  translitMode?: "show" | "tap" | "hide";
  /** Shown above the text, e.g. the speaker's name. */
  label?: string;
}

/** Script first, then pronunciation, then meaning: three separate layers. */
export function ArabicText({ ar, translit, meaning, itemId, size = "md", audio = true, translitMode, label }: ArabicTextProps) {
  const harakat = useReadingPrefs((state) => state.harakat);
  const profile = useProgress((state) => state.profile);
  const box = useProgress((state) => (itemId ? state.items[itemId]?.box : undefined));
  const [revealed, setRevealed] = useState(false);
  const mode = translitMode ?? translitModeFor(profile, box);

  return (
    <div className={`${styles.block} ${styles[size]}`}>
      {label ? <p className={styles.label}>{label}</p> : null}
      <p lang="ar" className={styles.script}>
        {harakat ? ar : stripHarakat(ar)}
      </p>
      {translit && (mode === "show" || revealed) ? (
        <p lang="en" className={styles.translit}>
          {translit}
        </p>
      ) : null}
      {translit && mode === "tap" && !revealed ? (
        <p>
          <button type="button" data-variant="help" onClick={() => setRevealed(true)}>
            <Bi t={UI.showPronunciation} layout="inline" />
          </button>
        </p>
      ) : null}
      {meaning ? (
        <p lang="en" className={styles.meaning}>
          {meaning}
        </p>
      ) : null}
      {audio ? <AudioControls text={ar} /> : null}
    </div>
  );
}
