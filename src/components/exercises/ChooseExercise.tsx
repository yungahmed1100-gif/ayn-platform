"use client";

import { useState } from "react";
import type { Exercise } from "@/content/schema";
import { ArabicText } from "@/components/arabic/ArabicText";
import { RichText } from "@/components/arabic/RichText";
import { Icon } from "@/components/ui/Icon";
import { ExerciseShell } from "./ExerciseShell";
import { Feedback, LiveRegion } from "./Feedback";
import { useAttempts } from "./useAttempts";
import type { ExerciseProps } from "./types";
import styles from "./exercises.module.css";

type Choose = Extract<Exercise, { type: "choose" }>;

export function ChooseExercise({ exercise, onComplete }: ExerciseProps<Choose>) {
  const attempts = useAttempts();
  const [picked, setPicked] = useState<number | null>(null);
  const [ruledOut, setRuledOut] = useState<ReadonlySet<number>>(new Set());

  const finish = (outcome: "first-try" | "with-support" | "shown") =>
    onComplete({ outcome, itemIds: exercise.itemIds });

  const pick = (index: number) => {
    if (attempts.done || ruledOut.has(index)) return;
    setPicked(index);
    if (index === exercise.answer) {
      attempts.solve();
      finish(attempts.misses === 0 ? "first-try" : "with-support");
      return;
    }
    attempts.miss();
    setRuledOut((prev) => new Set([...prev, index]));
  };

  const showAnswer = () => {
    attempts.reveal();
    setPicked(exercise.answer);
    finish("shown");
  };

  const wrong = picked !== null && picked !== exercise.answer ? exercise.options[picked] : null;
  const correct = exercise.options[exercise.answer];

  return (
    <ExerciseShell prompt={<RichText text={exercise.prompt} />}>
      {exercise.stimulus ? (
        <div className={styles.stimulus}>
          <ArabicText
            ar={exercise.stimulus.ar}
            translit={exercise.stimulus.translit}
            meaning={exercise.stimulus.meaning}
            size="lg"
            translitMode={exercise.hideTranslit ? "tap" : undefined}
          />
        </div>
      ) : null}

      <ul className={styles.options} role="list">
        {exercise.options.map((option, index) => {
          const isCorrect = attempts.done && index === exercise.answer;
          const isOut = ruledOut.has(index);
          return (
            <li key={option.label}>
              <button
                type="button"
                className={[styles.option, isCorrect && styles.optionCorrect, isOut && styles.optionOut]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => pick(index)}
                aria-disabled={attempts.done || isOut}
                aria-pressed={picked === index}
              >
                <span className={styles.optionContent}>
                  {option.arabic ? (
                    <span lang="ar" dir="rtl" className={styles.optionArabic}>
                      {option.label}
                    </span>
                  ) : (
                    <span>{option.label}</span>
                  )}
                  {option.arabic && option.translit && !exercise.hideTranslit ? (
                    <span className={styles.optionTranslit}>{option.translit}</span>
                  ) : null}
                </span>
                {isCorrect ? <Icon name="check" size={20} title="Correct answer" /> : null}
                {isOut ? <Icon name="close" size={18} title="Not this one" /> : null}
              </button>
            </li>
          );
        })}
      </ul>

      <LiveRegion>
        {attempts.state === "retry" && wrong ? (
          <Feedback tone="retry">
            {wrong.why ? (
              <p>
                <RichText text={wrong.why} />
              </p>
            ) : null}
            <p>
              <RichText text={exercise.hint} />
            </p>
          </Feedback>
        ) : null}
        {attempts.state === "solved" ? (
          <Feedback tone="success" title={attempts.misses === 0 ? "Correct" : "Got it. Well worked out"}>
            {correct.arabic ? (
              <p>
                <RichText text={`${correct.label}${correct.translit ? ` (${correct.translit})` : ""}`} />
              </p>
            ) : null}
          </Feedback>
        ) : null}
        {attempts.state === "shown" ? (
          <Feedback tone="shown">
            <p>
              <RichText text={correct.label} />. This one will come back in your review, so there&rsquo;s no need to memorise it now.
            </p>
          </Feedback>
        ) : null}
      </LiveRegion>

      {attempts.state === "retry" ? (
        <button type="button" className={styles.textButton} onClick={showAnswer}>
          Show me the answer
        </button>
      ) : null}
    </ExerciseShell>
  );
}
