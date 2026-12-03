"use client";

import { SLOW_RATE } from "@/lib/audio/types";
import { useSpeech } from "@/lib/audio/useSpeech";
import { UI } from "@/lib/uiText";
import { Bi } from "@/components/ui/Bi";
import styles from "./Arabic.module.css";

interface AudioControlsProps {
  text: string;
  /** Called after the learner starts playback. */
  onPlay?: () => void;
}

/** Native play / slow buttons. Says plainly when the browser has no Arabic voice. */
export function AudioControls({ text, onPlay }: AudioControlsProps) {
  const { status, speaking, speak } = useSpeech();

  if (status === "no-api" || status === "no-arabic-voice") {
    return (
      <p role="note" className={styles.noVoice}>
        <span lang="ar">لا يوجد صوت عربي في هذا المتصفح.</span>{" "}
        <span lang="en">No Arabic voice in this browser.</span>
      </p>
    );
  }

  const play = (rate: number) => {
    onPlay?.();
    void speak(text, { rate });
  };

  return (
    <span className={styles.audio}>
      <button type="button" data-variant="audio" onClick={() => play(1)} aria-busy={speaking}>
        ▶ <Bi t={UI.listen} layout="inline" />
      </button>
      <button type="button" data-variant="audio" onClick={() => play(SLOW_RATE)}>
        <Bi t={UI.slow} layout="inline" />
      </button>
    </span>
  );
}
