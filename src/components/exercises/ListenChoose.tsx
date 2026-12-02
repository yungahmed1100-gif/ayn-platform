"use client";

import { useState } from "react";
import type { Exercise } from "@/content/schema";
import { getItem } from "@/content/items";
import { ArabicText } from "@/components/arabic/ArabicText";
import { AudioControls } from "@/components/arabic/AudioControls";
import { RichText } from "@/components/arabic/RichText";
import { Icon } from "@/components/ui/Icon";
import { ExerciseShell } from "./ExerciseShell";
import { Feedback, LiveRegion } from "./Feedback";
import { useAttempts } from "./useAttempts";
import type { ExerciseProps } from "./types";
import styles from "./exercises.module.css";

type ListenChooseEx = Extract<Exercise, { type: "listen-choose" }>;

export function ListenChoose({ exercise, onComplete }: ExerciseProps<ListenChooseEx>) {
  const item = getItem(exercise.itemId);
  const attempts = useAttempts();
  const [showText, setShowText] = useState(false);
  const [ruledOut, setRuledOut] = useState<ReadonlySet<number>>(new Set());

  const finish = (outcome: "first-try" | "with-support" | "shown") =>
    onComplete({ outcome, itemIds: [item.id] });

  const pick = (index: number) => {
    if (attempts.done || ruledOut.has(index)) return;
    if (index === exercise.answer) {
      attempts.solve();
      finish(attempts.misses === 0 && !showText ? "first-try" : "with-support");
      return;
    }
    attempts.miss();
    setRuledOut((prev) => new Set([...prev, index]));
  };

  const showAnswer = () => {
    attempts.reveal();
    finish("shown");
  };

  return (
    <ExerciseShell prompt={exercise.prompt} instruction="You can replay it as often as you like, or slow it down.">
      <div className={styles.listenPanel}>
        <span className={styles.listenIcon}>
          <Icon name="ear" size={28} />
        </span>
        <AudioControls text={item.ar} label="Listen" />
        {!attempts.done ? (
          showText ? (
            <p lang="ar" dir="rtl" className={styles.listenText}>
              {item.ar}
            </p>
          ) : (
            <button type="button" className={styles.textButton} onClick={() => setShowText(true)}>
              Can&rsquo;t play audio? Show the Arabic text
            </button>
          )
        ) : null}
      </div>

      <ul className={styles.options} role="list">
        {exercise.options.map((option, index) => {
          const isCorrect = attempts.done && index === exercise.answer;
          const isOut = ruledOut.has(index);
          return (
            <li key={option}>
              <button
                type="button"
                className={[styles.option, isCorrect && styles.optionCorrect, isOut && styles.optionOut]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => pick(index)}
                aria-disabled={attempts.done || isOut}
              >
                <span>{option}</span>
                {isCorrect ? <Icon name="check" size={20} title="Correct answer" /> : null}
                {isOut ? <Icon name="close" size={18} title="Not this one" /> : null}
              </button>
            </li>
          );
        })}
      </ul>

      <LiveRegion>
        {attempts.state === "retry" ? (
          <Feedback tone="retry">
            <p>
              <RichText text={exercise.hint} />
            </p>
          </Feedback>
        ) : null}
        {attempts.done ? (
          <Feedback tone={attempts.state === "shown" ? "shown" : "success"} title={attempts.state === "shown" ? undefined : "Yes"}>
            <ArabicText ar={item.ar} translit={item.translit} meaning={item.meaning} itemId={item.id} audio={false} />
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
