"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { SLOW_RATE } from "@/lib/audio/types";
import { useSpeech } from "@/lib/audio/useSpeech";
import styles from "./Arabic.module.css";

interface AudioControlsProps {
  text: string;
  compact?: boolean;
  /** Called after the learner starts playback (e.g. to count a listen as support). */
  onPlay?: () => void;
  label?: string;
}

/** Play and slow-play controls. Says plainly when the browser has no Arabic voice. */
export function AudioControls({ text, compact = false, onPlay, label = "Play" }: AudioControlsProps) {
  const { status, speaking, speak } = useSpeech();
  const [lastRate, setLastRate] = useState<number | null>(null);
  const unavailable = status === "no-api" || status === "no-arabic-voice";

  const play = (rate: number) => {
    if (unavailable) return;
    setLastRate(rate);
    onPlay?.();
    void speak(text, { rate });
  };

  if (unavailable) {
    return (
      <p className={styles.noVoice} role="note">
        <Icon name="info" size={16} />
        No Arabic voice in this browser. Read along with the text.
      </p>
    );
  }

  return (
    <div className={[styles.audio, compact && styles.audioCompact].filter(Boolean).join(" ")}>
      <button
        type="button"
        className={styles.audioButton}
        onClick={() => play(1)}
        aria-label={compact ? `${label}: listen` : undefined}
        aria-busy={speaking && lastRate === 1}
      >
        <Icon name="play" size={18} />
        {compact ? null : <span>{label}</span>}
      </button>
      <button
        type="button"
        className={styles.audioButton}
        onClick={() => play(SLOW_RATE)}
        aria-label="Play slowly"
        aria-busy={speaking && lastRate === SLOW_RATE}
      >
        <Icon name="slow" size={18} />
        {compact ? null : <span>Slow</span>}
      </button>
    </div>
  );
}
