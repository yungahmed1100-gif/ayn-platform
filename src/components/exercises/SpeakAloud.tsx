"use client";

import { useState } from "react";
import type { Exercise } from "@/content/schema";
import { getItem } from "@/content/items";
import { UI } from "@/lib/uiText";
import { ArabicText } from "@/components/arabic/ArabicText";
import { RichText } from "@/components/arabic/RichText";
import { Bi } from "@/components/ui/Bi";
import { ExerciseShell } from "./ExerciseShell";
import { Feedback, LiveRegion } from "./Feedback";
import { useRecorder } from "./useRecorder";
import type { ExerciseProps } from "./types";
import styles from "./exercises.module.css";

type Speak = Extract<Exercise, { type: "speak" }>;

const MIC_OFF = { ar: "الميكروفون مغلق. قلها بصوت عالٍ.", en: "Mic is off. Say it aloud instead." };
const NO_RECORDING = {
  ar: "التسجيل غير متاح هنا. قلها بصوت عالٍ.",
  en: "Recording isn't available here. Say it aloud instead.",
};

/** Hear, record, compare, self-rate. Never auto-graded (agent.md §4.3). */
export function SpeakAloud({ exercise, onComplete }: ExerciseProps<Speak>) {
  const item = getItem(exercise.itemId);
  const recorder = useRecorder();
  const [rating, setRating] = useState<"close" | "practise" | null>(null);
  const canRecord = recorder.state !== "unsupported" && recorder.state !== "denied";

  const rate = (value: "close" | "practise") => {
    setRating(value);
    onComplete({ outcome: value === "close" ? "first-try" : "with-support", itemIds: [item.id] });
  };

  return (
    <ExerciseShell prompt={<RichText text={exercise.prompt} />}>
      <ArabicText ar={item.ar} translit={item.translit} meaning={item.meaning} itemId={item.id} size="lg" />
      <p className="muted">
        <RichText text={exercise.tip} />
      </p>
      {canRecord ? (
        <p className={styles.actions}>
          {recorder.state === "recording" ? (
            <button type="button" data-variant="audio" onClick={recorder.stop}>
              ■ <Bi t={UI.stop} layout="inline" />
            </button>
          ) : (
            <button
              type="button"
              data-variant="audio"
              onClick={() => void recorder.start()}
              disabled={recorder.state === "requesting" || rating !== null}
            >
              ● <Bi t={recorder.state === "recorded" ? UI.recordAgain : UI.record} layout="inline" />
            </button>
          )}
          {recorder.state === "recording" ? (
            <span role="status" className={styles.recording}>
              <Bi t={{ ar: "جارٍ التسجيل…", en: "Recording…" }} layout="inline" />
            </span>
          ) : null}
        </p>
      ) : (
        <p className="muted">
          <Bi t={recorder.state === "denied" ? MIC_OFF : NO_RECORDING} />
        </p>
      )}
      {recorder.url ? <audio className={styles.playback} controls src={recorder.url} /> : null}
      {rating === null ? (
        <fieldset className={styles.fieldset}>
          <legend>
            <Bi t={{ ar: "كيف بدا نطقك؟ قرارك أنت، لا درجة.", en: "How did it sound? (Your call, not a score.)" }} />
          </legend>
          <p className={styles.actions}>
            <button type="button" onClick={() => rate("close")}>
              <Bi t={UI.close} layout="inline" />
            </button>
            <button type="button" onClick={() => rate("practise")}>
              <Bi t={UI.practiseMore} layout="inline" />
            </button>
          </p>
        </fieldset>
      ) : null}
      <LiveRegion>
        {rating === "close" ? <Feedback tone="success" title={UI.gotIt} /> : null}
        {rating === "practise" ? (
          <Feedback tone="info">
            <p>
              <Bi t={{ ar: "ستعود إليك قريبًا.", en: "It will come back soon." }} />
            </p>
          </Feedback>
        ) : null}
      </LiveRegion>
    </ExerciseShell>
  );
}
