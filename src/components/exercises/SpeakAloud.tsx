"use client";

import { useState } from "react";
import type { Exercise } from "@/content/schema";
import { getItem } from "@/content/items";
import { ArabicText } from "@/components/arabic/ArabicText";
import { RichText } from "@/components/arabic/RichText";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/button";
import { ExerciseShell } from "./ExerciseShell";
import { Feedback, LiveRegion } from "./Feedback";
import { useRecorder } from "./useRecorder";
import type { ExerciseProps } from "./types";
import styles from "./exercises.module.css";

type Speak = Extract<Exercise, { type: "speak" }>;

/**
 * Speaking practice without fake grading (agent.md §4.3: never pretend to hear audio).
 * The learner hears the model, records, compares, and judges their own attempt.
 */
export function SpeakAloud({ exercise, onComplete }: ExerciseProps<Speak>) {
  const item = getItem(exercise.itemId);
  const recorder = useRecorder();
  const [rating, setRating] = useState<"close" | "practise" | null>(null);

  const rate = (value: "close" | "practise") => {
    setRating(value);
    onComplete({ outcome: value === "close" ? "first-try" : "with-support", itemIds: [item.id] });
  };

  const canRecord = recorder.state !== "unsupported" && recorder.state !== "denied";

  return (
    <ExerciseShell prompt={exercise.prompt}>
      <div className={styles.stimulus}>
        <ArabicText ar={item.ar} translit={item.translit} meaning={item.meaning} itemId={item.id} size="lg" />
      </div>
      <div className={styles.tip}>
        <Icon name="lightbulb" size={20} />
        <p>
          <RichText text={exercise.tip} />
        </p>
      </div>

      <div className={styles.recorder}>
        {canRecord ? (
          recorder.state === "recording" ? (
            <button type="button" className={buttonClass("dark", { small: true })} onClick={recorder.stop}>
              <Icon name="stop" size={18} /> Stop recording
            </button>
          ) : (
            <button
              type="button"
              className={buttonClass("ghost", { small: true })}
              onClick={() => void recorder.start()}
              disabled={recorder.state === "requesting" || rating !== null}
            >
              <Icon name="mic" size={18} /> {recorder.state === "recorded" ? "Record again" : "Record yourself"}
            </button>
          )
        ) : (
          <p className={styles.instruction}>
            {recorder.state === "denied"
              ? "Microphone access is off. That's fine: say it aloud, then compare with the model."
              : "Recording isn't available in this browser. Say it aloud, then compare with the model."}
          </p>
        )}
        {recorder.state === "recording" ? (
          <p className={styles.recordingDot} role="status">
            Recording… (up to 8 seconds)
          </p>
        ) : null}
        {recorder.url ? (
          <div className={styles.playback}>
            <p className={styles.fieldLabel}>Your recording</p>
            <audio controls src={recorder.url} />
          </div>
        ) : null}
      </div>

      {rating === null ? (
        <fieldset className={styles.selfCheck}>
          <legend>Compare with the model. How did it sound?</legend>
          <div className={styles.actions}>
            <button type="button" className={buttonClass("dark", { small: true })} onClick={() => rate("close")}>
              Close to the model
            </button>
            <button type="button" className={buttonClass("ghost", { small: true })} onClick={() => rate("practise")}>
              I&rsquo;d like more practice
            </button>
          </div>
          <p className={styles.instruction}>This is your judgement, not a score. We don&rsquo;t grade pronunciation automatically.</p>
        </fieldset>
      ) : null}

      <LiveRegion>
        {rating === "close" ? (
          <Feedback tone="success" title="Nice work">
            <p>Trying a new sound out loud is exactly how it gets easier.</p>
          </Feedback>
        ) : null}
        {rating === "practise" ? (
          <Feedback tone="info" title="Good call">
            <p>We&rsquo;ll bring this phrase back soon. Try the slow audio once more before you move on.</p>
          </Feedback>
        ) : null}
      </LiveRegion>
    </ExerciseShell>
  );
}
