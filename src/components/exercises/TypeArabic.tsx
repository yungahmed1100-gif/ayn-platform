"use client";

import { useId, useState } from "react";
import type { Exercise } from "@/content/schema";
import { answersMatch } from "@/lib/arabic";
import { UI } from "@/lib/uiText";
import { RichText } from "@/components/arabic/RichText";
import { ArabicText } from "@/components/arabic/ArabicText";
import { Bi } from "@/components/ui/Bi";
import { ArabicKeyboard } from "./ArabicKeyboard";
import { AttemptFeedback, ShowAnswer } from "./AttemptFeedback";
import { ExerciseShell } from "./ExerciseShell";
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
      onComplete({ outcome: attempts.solvedOutcome, itemIds: exercise.itemIds });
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
            <ShowAnswer state={attempts.state} onClick={showAnswer} />
          </p>
        ) : null}
      </form>
      <AttemptFeedback
        state={attempts.state}
        misses={attempts.misses}
        hint={exercise.hint}
        answer={<ArabicText ar={exercise.answer} />}
      />
    </ExerciseShell>
  );
}
