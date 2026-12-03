"use client";

import { useId, useMemo, useState } from "react";
import type { Exercise } from "@/content/schema";
import { getItem } from "@/content/items";
import { stableShuffle } from "@/lib/review";
import type { Outcome } from "@/lib/srs";
import { UI } from "@/lib/uiText";
import { RichText } from "@/components/arabic/RichText";
import { Bi } from "@/components/ui/Bi";
import { HelpButton } from "@/components/ui/HelpButton";
import { ExerciseShell } from "./ExerciseShell";
import { Feedback, LiveRegion } from "./Feedback";
import type { ExerciseProps } from "./types";
import styles from "./exercises.module.css";

type Match = Extract<Exercise, { type: "match" }>;

/** Matching with native selects: pick the meaning for each Arabic phrase, then check. */
export function MatchPairs({ exercise, onComplete }: ExerciseProps<Match>) {
  const baseId = useId();
  const items = useMemo(() => exercise.itemIds.map(getItem), [exercise.itemIds]);
  const meanings = useMemo(
    () => stableShuffle(items, exercise.itemIds.join("|"), (i) => i.id),
    [items, exercise.itemIds],
  );
  const [choices, setChoices] = useState<Readonly<Record<string, string>>>({});
  const [locked, setLocked] = useState<ReadonlySet<string>>(new Set());
  const [missed, setMissed] = useState<ReadonlySet<string>>(new Set());
  const [checked, setChecked] = useState(false);
  const complete = locked.size === items.length;

  const finish = (nextMissed: ReadonlySet<string>, shown: boolean) => {
    const perItem: Record<string, Outcome> = Object.fromEntries(
      items.map((i) => [
        i.id,
        shown && !locked.has(i.id) ? "shown" : nextMissed.has(i.id) ? "with-support" : "first-try",
      ]),
    );
    onComplete({
      outcome: shown ? "shown" : nextMissed.size ? "with-support" : "first-try",
      itemIds: exercise.itemIds,
      perItem,
    });
  };

  const check = () => {
    const right = items.filter((i) => choices[i.id] === i.id).map((i) => i.id);
    const wrong = items.filter((i) => choices[i.id] !== i.id).map((i) => i.id);
    const nextLocked = new Set([...locked, ...right]);
    const nextMissed = new Set([...missed, ...wrong]);
    setLocked(nextLocked);
    setMissed(nextMissed);
    setChecked(true);
    if (nextLocked.size === items.length) finish(nextMissed, false);
  };

  const showAnswers = () => {
    setChoices(Object.fromEntries(items.map((i) => [i.id, i.id])));
    setLocked(new Set(items.map((i) => i.id)));
    finish(missed, true);
  };

  return (
    <ExerciseShell prompt={<RichText text={exercise.prompt} />}>
      <ul className={styles.matchList}>
        {items.map((item) => {
          const id = `${baseId}-${item.id}`;
          const done = locked.has(item.id);
          return (
            <li key={item.id}>
              <label htmlFor={id} lang="ar" className={styles.matchArabic}>
                {item.ar}
              </label>
              <select
                id={id}
                value={choices[item.id] ?? ""}
                disabled={done}
                onChange={(e) => setChoices((prev) => ({ ...prev, [item.id]: e.target.value }))}
              >
                <option value="">
                  — {UI.meaning.ar} · {UI.meaning.en} —
                </option>
                {meanings.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.meaning}
                  </option>
                ))}
              </select>
              {done ? (
                <span className={styles.markRight} aria-label="correct">
                  ✓
                </span>
              ) : checked && missed.has(item.id) ? (
                <span className={styles.markWrong} aria-label="try again">
                  ✗
                </span>
              ) : null}
            </li>
          );
        })}
      </ul>
      {!complete ? (
        <p className={styles.actions}>
          <button
            type="button"
            data-variant="primary"
            onClick={check}
            disabled={items.some((i) => !locked.has(i.id) && !choices[i.id])}
          >
            <Bi t={UI.check} layout="inline" />
          </button>
          {missed.size > 0 ? <HelpButton label={UI.showAnswer} onClick={showAnswers} /> : null}
        </p>
      ) : null}
      <LiveRegion>
        {checked && !complete ? (
          <Feedback tone="retry">
            <p>
              <Bi
                t={{
                  ar: `${locked.size} من ${items.length} صحيحة. صحّح ما عليه ✗.`,
                  en: `${locked.size} of ${items.length} right. Fix the ones marked ✗.`,
                }}
              />
            </p>
          </Feedback>
        ) : null}
        {complete ? <Feedback tone="success" /> : null}
      </LiveRegion>
    </ExerciseShell>
  );
}
