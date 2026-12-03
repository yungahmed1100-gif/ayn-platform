"use client";

import { useState } from "react";
import type { Exercise } from "@/content/schema";
import { getItem } from "@/content/items";
import { UI } from "@/lib/uiText";
import { ArabicText } from "@/components/arabic/ArabicText";
import { AudioControls } from "@/components/arabic/AudioControls";
import { RichText } from "@/components/arabic/RichText";
import { HelpButton } from "@/components/ui/HelpButton";
import { AttemptFeedback, ShowAnswer } from "./AttemptFeedback";
import { ExerciseShell } from "./ExerciseShell";
import { OptionList } from "./OptionList";
import { useAttempts } from "./useAttempts";
import { useRuledOut } from "./useRuledOut";
import type { ExerciseProps } from "./types";

type ListenChooseEx = Extract<Exercise, { type: "listen-choose" }>;

export function ListenChoose({ exercise, onComplete }: ExerciseProps<ListenChooseEx>) {
  const item = getItem(exercise.itemId);
  const attempts = useAttempts();
  const { ruledOut, ruleOut } = useRuledOut();
  const [showText, setShowText] = useState(false);

  const pick = (index: number) => {
    if (index === exercise.answer) {
      attempts.solve();
      onComplete({ outcome: showText ? "with-support" : attempts.solvedOutcome, itemIds: [item.id] });
      return;
    }
    attempts.miss();
    ruleOut(index);
  };

  const showAnswer = () => {
    attempts.reveal();
    onComplete({ outcome: "shown", itemIds: [item.id] });
  };

  return (
    <ExerciseShell prompt={<RichText text={exercise.prompt} />}>
      <AudioControls text={item.ar} />
      {!attempts.done ? (
        showText ? (
          <ArabicText ar={item.ar} audio={false} translitMode="hide" />
        ) : (
          <p>
            <HelpButton label={UI.showText} onClick={() => setShowText(true)} />
          </p>
        )
      ) : null}
      <OptionList
        options={exercise.options.map((o) => ({ key: o, label: o }))}
        correctIndex={attempts.done ? exercise.answer : null}
        ruledOut={ruledOut}
        locked={attempts.done}
        onPick={pick}
      />
      <AttemptFeedback
        state={attempts.state}
        misses={attempts.misses}
        hint={exercise.hint}
        answer={
          <ArabicText ar={item.ar} translit={item.translit} meaning={item.meaning} itemId={item.id} audio={false} />
        }
      />
      <ShowAnswer state={attempts.state} onClick={showAnswer} />
    </ExerciseShell>
  );
}
