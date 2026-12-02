"use client";

import { useState } from "react";
import type { Roleplay } from "@/content/schema";
import { ArabicText } from "@/components/arabic/ArabicText";
import { RichText } from "@/components/arabic/RichText";
import { Icon } from "@/components/ui/Icon";
import { Feedback, LiveRegion } from "./Feedback";
import type { ExerciseResult } from "./types";
import styles from "./exercises.module.css";

interface RolePlayProps {
  roleplay: Roleplay;
  onComplete: (result: ExerciseResult) => void;
}

interface TurnLog {
  readonly turn: number;
  readonly choice: number;
}

/** A short, realistic scene. The learner acts; feedback keeps meaning first. */
export function RolePlay({ roleplay, onComplete }: RolePlayProps) {
  const [turn, setTurn] = useState(0);
  const [log, setLog] = useState<readonly TurnLog[]>([]);
  const [ruledOut, setRuledOut] = useState<ReadonlySet<number>>(new Set());
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [showMeanings, setShowMeanings] = useState(false);
  const [misses, setMisses] = useState(0);

  const finished = turn >= roleplay.turns.length;
  const current = roleplay.turns[Math.min(turn, roleplay.turns.length - 1)];

  const choose = (index: number) => {
    if (finished || ruledOut.has(index)) return;
    const choice = current.choices[index];
    setFeedback({ ok: choice.ok, text: choice.feedback });
    if (!choice.ok) {
      setMisses((m) => m + 1);
      setRuledOut((prev) => new Set([...prev, index]));
      return;
    }
    const nextLog = [...log, { turn, choice: index }];
    setLog(nextLog);
    setRuledOut(new Set());
    const nextTurn = turn + 1;
    setTurn(nextTurn);
    if (nextTurn >= roleplay.turns.length) {
      onComplete({ outcome: misses === 0 && !showMeanings ? "first-try" : "with-support", itemIds: roleplay.itemIds });
    }
  };

  return (
    <section className={styles.shell}>
      <p className={styles.eyebrow}>Real-world task</p>
      <h2 className={styles.prompt}>{roleplay.scene}</h2>
      <p className={styles.instruction}>{roleplay.role} Choose what you would say.</p>

      <ol className={styles.scene} aria-label="Conversation so far">
        {log.map(({ turn: t, choice }) => {
          const past = roleplay.turns[t];
          const line = past.choices[choice].line;
          return (
            <li key={t} className={styles.sceneTurn}>
              <div className={styles.bubblePartner}>
                <ArabicText label={past.speaker} ar={past.partner.ar} meaning={past.partner.meaning} audio={false} translitMode="hide" />
              </div>
              <div className={styles.bubbleYou}>
                <ArabicText label="You" ar={line.ar} audio={false} translitMode="hide" />
              </div>
            </li>
          );
        })}
        {!finished ? (
          <li className={styles.sceneTurn}>
            <div className={styles.bubblePartner}>
              <ArabicText
                label={current.speaker}
                ar={current.partner.ar}
                translit={current.partner.translit}
                meaning={showMeanings ? current.partner.meaning : undefined}
              />
            </div>
          </li>
        ) : null}
      </ol>

      {!finished ? (
        <>
          <ul className={styles.options} role="list" aria-label="Your reply">
            {current.choices.map((choice, index) => (
              <li key={choice.line.ar}>
                <button
                  type="button"
                  className={[styles.option, ruledOut.has(index) && styles.optionOut].filter(Boolean).join(" ")}
                  onClick={() => choose(index)}
                  aria-disabled={ruledOut.has(index)}
                >
                  <span className={styles.optionContent}>
                    <span lang="ar" dir="rtl" className={styles.optionArabic}>
                      {choice.line.ar}
                    </span>
                    <span className={styles.optionTranslit}>{choice.line.translit}</span>
                    {showMeanings ? <span className={styles.optionMeaning}>{choice.line.meaning}</span> : null}
                  </span>
                  {ruledOut.has(index) ? <Icon name="close" size={18} title="Try another reply" /> : null}
                </button>
              </li>
            ))}
          </ul>
          {!showMeanings ? (
            <button type="button" className={styles.textButton} onClick={() => setShowMeanings(true)}>
              I&rsquo;m stuck. Show the meanings
            </button>
          ) : null}
        </>
      ) : null}

      <LiveRegion>
        {feedback ? (
          <Feedback tone={feedback.ok ? "success" : "retry"} title={feedback.ok ? "Natural" : "Understandable. Try a better fit"}>
            <p>
              <RichText text={feedback.text} />
            </p>
          </Feedback>
        ) : null}
        {finished ? (
          <Feedback tone="success" title="Scene complete">
            <p>You handled the whole exchange in Arabic.</p>
          </Feedback>
        ) : null}
      </LiveRegion>
    </section>
  );
}
