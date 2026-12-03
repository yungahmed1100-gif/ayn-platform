"use client";

import { useState } from "react";
import type { Exercise } from "@/content/schema";
import { UI } from "@/lib/uiText";
import { ArabicText } from "@/components/arabic/ArabicText";
import { RichText } from "@/components/arabic/RichText";
import { Bi } from "@/components/ui/Bi";
import { ExerciseShell } from "./ExerciseShell";
import { Feedback, LiveRegion } from "./Feedback";
import { OptionList } from "./OptionList";
import { useAttempts } from "./useAttempts";
import type { ExerciseProps } from "./types";

type Choose = Extract<Exercise, { type: "choose" }>;

export function ChooseExercise({ exercise, onComplete }: ExerciseProps<Choose>) {
  const attempts = useAttempts();
  const [picked, setPicked] = useState<number | null>(null);
  const [ruledOut, setRuledOut] = useState<ReadonlySet<number>>(new Set());

  const pick = (index: number) => {
    setPicked(index);
    if (index === exercise.answer) {
      attempts.solve();
      onComplete({ outcome: attempts.misses === 0 ? "first-try" : "with-support", itemIds: exercise.itemIds });
      return;
    }
    attempts.miss();
    setRuledOut((prev) => new Set([...prev, index]));
  };

  const showAnswer = () => {
    attempts.reveal();
    onComplete({ outcome: "shown", itemIds: exercise.itemIds });
  };

  const wrong = picked !== null && picked !== exercise.answer ? exercise.options[picked] : null;
  const correct = exercise.options[exercise.answer];

  return (
    <ExerciseShell prompt={<RichText text={exercise.prompt} />}>
      {exercise.stimulus ? (
        <ArabicText
          ar={exercise.stimulus.ar}
          translit={exercise.stimulus.translit}
          meaning={exercise.stimulus.meaning}
          size="lg"
          translitMode={exercise.hideTranslit ? "tap" : undefined}
        />
      ) : null}
      <OptionList
        options={exercise.options.map((o) => ({
          key: o.label,
          label: o.label,
          arabic: o.arabic,
          sub: o.arabic && !exercise.hideTranslit ? o.translit : undefined,
        }))}
        correctIndex={attempts.done ? exercise.answer : null}
        ruledOut={ruledOut}
        locked={attempts.done}
        onPick={pick}
      />
      <LiveRegion>
        {attempts.state === "retry" && wrong ? (
          <Feedback tone="retry">
            <p>
              <RichText text={wrong.why ?? exercise.hint} />
            </p>
          </Feedback>
        ) : null}
        {attempts.state === "solved" ? <Feedback tone="success" title={attempts.misses ? UI.gotIt : UI.correct} /> : null}
        {attempts.state === "shown" ? (
          <Feedback tone="shown">
            <p>
              <RichText text={correct.label} />
            </p>
          </Feedback>
        ) : null}
      </LiveRegion>
      {attempts.state === "retry" ? (
        <p>
          <button type="button" data-variant="help" onClick={showAnswer}>
            <Bi t={UI.showAnswer} layout="inline" />
          </button>
        </p>
      ) : null}
    </ExerciseShell>
  );
}
