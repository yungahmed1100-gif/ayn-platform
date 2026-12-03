"use client";

import { useState } from "react";
import type { Exercise } from "@/content/schema";
import { getItem } from "@/content/items";
import { UI } from "@/lib/uiText";
import { ArabicText } from "@/components/arabic/ArabicText";
import { AudioControls } from "@/components/arabic/AudioControls";
import { RichText } from "@/components/arabic/RichText";
import { Bi } from "@/components/ui/Bi";
import { ExerciseShell } from "./ExerciseShell";
import { Feedback, LiveRegion } from "./Feedback";
import { OptionList } from "./OptionList";
import { useAttempts } from "./useAttempts";
import type { ExerciseProps } from "./types";

type ListenChooseEx = Extract<Exercise, { type: "listen-choose" }>;

export function ListenChoose({ exercise, onComplete }: ExerciseProps<ListenChooseEx>) {
  const item = getItem(exercise.itemId);
  const attempts = useAttempts();
  const [showText, setShowText] = useState(false);
  const [ruledOut, setRuledOut] = useState<ReadonlySet<number>>(new Set());

  const pick = (index: number) => {
    if (index === exercise.answer) {
      attempts.solve();
      onComplete({ outcome: attempts.misses === 0 && !showText ? "first-try" : "with-support", itemIds: [item.id] });
      return;
    }
    attempts.miss();
    setRuledOut((prev) => new Set([...prev, index]));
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
          <p lang="ar" style={{ fontSize: "var(--text-arabic)" }}>
            {item.ar}
          </p>
        ) : (
          <p>
            <button type="button" data-variant="help" onClick={() => setShowText(true)}>
              <Bi t={UI.showText} layout="inline" />
            </button>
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
            <ArabicText ar={item.ar} translit={item.translit} meaning={item.meaning} itemId={item.id} audio={false} />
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
