"use client";

import { useState } from "react";
import type { Exercise } from "@/content/schema";
import { ArabicText } from "@/components/arabic/ArabicText";
import { RichText } from "@/components/arabic/RichText";
import { AttemptFeedback, ShowAnswer } from "./AttemptFeedback";
import { ExerciseShell } from "./ExerciseShell";
import { OptionList } from "./OptionList";
import { useAttempts } from "./useAttempts";
import { useRuledOut } from "./useRuledOut";
import type { ExerciseProps } from "./types";

type Choose = Extract<Exercise, { type: "choose" }>;

export function ChooseExercise({ exercise, onComplete }: ExerciseProps<Choose>) {
  const attempts = useAttempts();
  const { ruledOut, ruleOut } = useRuledOut();
  const [picked, setPicked] = useState<number | null>(null);

  const pick = (index: number) => {
    setPicked(index);
    if (index === exercise.answer) {
      attempts.solve();
      onComplete({ outcome: attempts.solvedOutcome, itemIds: exercise.itemIds });
      return;
    }
    attempts.miss();
    ruleOut(index);
  };

  const showAnswer = () => {
    attempts.reveal();
    onComplete({ outcome: "shown", itemIds: exercise.itemIds });
  };

  const wrong = picked !== null && picked !== exercise.answer ? exercise.options[picked] : null;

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
      <AttemptFeedback
        state={attempts.state}
        misses={attempts.misses}
        hint={wrong?.why ?? exercise.hint}
        answer={
          <p>
            <RichText text={exercise.options[exercise.answer].label} />
          </p>
        }
        answerOnSuccess={false}
      />
      <ShowAnswer state={attempts.state} onClick={showAnswer} />
    </ExerciseShell>
  );
}
