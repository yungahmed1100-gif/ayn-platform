"use client";

import { useId, useState } from "react";
import type { Exercise } from "@/content/schema";
import { answersMatch } from "@/lib/arabic";
import { UI } from "@/lib/uiText";
import { RichText } from "@/components/arabic/RichText";
import { ArabicText } from "@/components/arabic/ArabicText";
import { Bi } from "@/components/ui/Bi";
import { ArabicKeyboard } from "./ArabicKeyboard";
import { ExerciseShell } from "./ExerciseShell";
import { Feedback, LiveRegion } from "./Feedback";
import { useAttempts } from "./useAttempts";
import type { ExerciseProps } from "./types";
import styles from "./exercises.module.css";

type TypeEx = Extract<Exercise, { type: "type-arabic" }>;

export function TypeArabic({ exercise, onComplete }: ExerciseProps<TypeEx>) {
  const inputId = useId();
  const attempts = useAttempts();
  const [value, setValue] = useState("");

  const check = () => {
    if (answersMatch(value, [exercise.answer, ...exercise.accept])) {
      attempts.solve();
      onComplete({ outcome: attempts.misses === 0 ? "first-try" : "with-support", itemIds: exercise.itemIds });
      return;
    }
    attempts.miss();
  };

  const showAnswer = () => {
    attempts.reveal();
    setValue(exercise.answer);
    onComplete({ outcome: "shown", itemIds: exercise.itemIds });
  };

  return (
    <ExerciseShell prompt={<RichText text={exercise.prompt} />}>
      <form
        className={styles.typeForm}
        onSubmit={(event) => {
          event.preventDefault();
          if (!attempts.done && value.trim()) check();
        }}
      >
        <label htmlFor={inputId}>
          <Bi t={UI.answer} layout="inline" />
        </label>
        <input
          id={inputId}
          lang="ar"
          dir="rtl"
          className={styles.arabicInput}
          autoComplete="off"
          spellCheck={false}
          value={value}
          readOnly={attempts.done}
          onChange={(event) => setValue(event.target.value)}
        />
        <ArabicKeyboard
          keys={exercise.keys}
          disabled={attempts.done}
          onKey={(key) => setValue((v) => v + key)}
          onBackspace={() => setValue((v) => [...v].slice(0, -1).join(""))}
        />
        {!attempts.done ? (
          <p className={styles.actions}>
            <button type="submit" data-variant="primary" disabled={!value.trim()}>
              <Bi t={UI.check} layout="inline" />
            </button>
            {attempts.state === "retry" ? (
              <button type="button" data-variant="help" onClick={showAnswer}>
                <Bi t={UI.showAnswer} layout="inline" />
              </button>
            ) : null}
          </p>
        ) : null}
      </form>
      <LiveRegion>
        {attempts.state === "retry" ? (
          <Feedback tone="retry">
            <p>
              <RichText text={exercise.hint} />
            </p>
          </Feedback>
        ) : null}
        {attempts.done ? (
          <Feedback tone={attempts.state === "shown" ? "shown" : "success"}>
            <ArabicText ar={exercise.answer} />
          </Feedback>
        ) : null}
      </LiveRegion>
    </ExerciseShell>
  );
}
