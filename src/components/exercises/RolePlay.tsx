"use client";

import { useState } from "react";
import type { Roleplay } from "@/content/schema";
import { UI } from "@/lib/uiText";
import { ArabicText } from "@/components/arabic/ArabicText";
import { RichText } from "@/components/arabic/RichText";
import { Bi } from "@/components/ui/Bi";
import { Feedback, LiveRegion } from "./Feedback";
import { OptionList } from "./OptionList";
import type { ExerciseResult } from "./types";
import styles from "./exercises.module.css";

interface RolePlayProps {
  roleplay: Roleplay;
  onComplete: (result: ExerciseResult) => void;
}

/** A short real scene. The learner picks each reply; feedback keeps meaning first. */
export function RolePlay({ roleplay, onComplete }: RolePlayProps) {
  const [turn, setTurn] = useState(0);
  const [log, setLog] = useState<readonly number[]>([]);
  const [ruledOut, setRuledOut] = useState<ReadonlySet<number>>(new Set());
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [showMeanings, setShowMeanings] = useState(false);
  const [misses, setMisses] = useState(0);

  const finished = turn >= roleplay.turns.length;
  const current = roleplay.turns[Math.min(turn, roleplay.turns.length - 1)];

  const choose = (index: number) => {
    const choice = current.choices[index];
    setFeedback({ ok: choice.ok, text: choice.feedback });
    if (!choice.ok) {
      setMisses((m) => m + 1);
      setRuledOut((prev) => new Set([...prev, index]));
      return;
    }
    setLog((prev) => [...prev, index]);
    setRuledOut(new Set());
    setTurn(turn + 1);
    if (turn + 1 >= roleplay.turns.length) {
      onComplete({ outcome: misses === 0 && !showMeanings ? "first-try" : "with-support", itemIds: roleplay.itemIds });
    }
  };

  return (
    <section className={styles.shell}>
      <h2 className={styles.prompt}>
        <RichText text={roleplay.scene} />
      </h2>
      <ol className={styles.scene}>
        {log.map((choice, t) => (
          <li key={t}>
            <ArabicText label={roleplay.turns[t].speaker} ar={roleplay.turns[t].partner.ar} audio={false} translitMode="hide" />
            <ArabicText label={`${UI.you.ar} · ${UI.you.en}`} ar={roleplay.turns[t].choices[choice].line.ar} audio={false} translitMode="hide" />
          </li>
        ))}
        {!finished ? (
          <li>
            <ArabicText
              label={current.speaker}
              ar={current.partner.ar}
              translit={current.partner.translit}
              meaning={showMeanings ? current.partner.meaning : undefined}
            />
          </li>
        ) : null}
      </ol>
      {!finished ? (
        <>
          <OptionList
            label="Your reply"
            options={current.choices.map((c) => ({
              key: c.line.ar,
              label: c.line.ar,
              arabic: true,
              sub: showMeanings ? `${c.line.translit} · ${c.line.meaning}` : c.line.translit,
            }))}
            correctIndex={null}
            ruledOut={ruledOut}
            locked={false}
            onPick={choose}
          />
          {!showMeanings ? (
            <p>
              <button type="button" data-variant="help" onClick={() => setShowMeanings(true)}>
                <Bi t={UI.stuck} layout="inline" />
              </button>
            </p>
          ) : null}
        </>
      ) : null}
      <LiveRegion>
        {feedback && !finished ? (
          <Feedback tone={feedback.ok ? "success" : "retry"}>
            <p>
              <RichText text={feedback.text} />
            </p>
          </Feedback>
        ) : null}
        {finished ? <Feedback tone="success" title={UI.gotIt} /> : null}
      </LiveRegion>
    </section>
  );
}
