"use client";

import { useMemo, useState } from "react";
import type { Exercise } from "@/content/schema";
import { getItem } from "@/content/items";
import { stableShuffle } from "@/lib/review";
import type { Outcome } from "@/lib/srs";
import { Icon } from "@/components/ui/Icon";
import { ExerciseShell } from "./ExerciseShell";
import { Feedback, LiveRegion } from "./Feedback";
import type { ExerciseProps } from "./types";
import styles from "./exercises.module.css";

type Match = Extract<Exercise, { type: "match" }>;

export function MatchPairs({ exercise, onComplete }: ExerciseProps<Match>) {
  const items = useMemo(() => exercise.itemIds.map(getItem), [exercise.itemIds]);
  const meanings = useMemo(
    () => stableShuffle(items, exercise.itemIds.join("|"), (item) => item.id),
    [items, exercise.itemIds],
  );
  const [selected, setSelected] = useState<string | null>(null);
  const [matched, setMatched] = useState<ReadonlySet<string>>(new Set());
  const [missed, setMissed] = useState<ReadonlySet<string>>(new Set());
  const [message, setMessage] = useState<string | null>(null);

  const complete = matched.size === items.length;

  const chooseMeaning = (id: string) => {
    if (!selected || complete || matched.has(id)) return;
    if (id === selected) {
      const nextMatched = new Set([...matched, id]);
      setMatched(nextMatched);
      setSelected(null);
      setMessage(`Matched: ${items.find((item) => item.id === id)?.meaning}.`);
      if (nextMatched.size === items.length) {
        const perItem: Record<string, Outcome> = Object.fromEntries(
          items.map((item) => [item.id, missed.has(item.id) ? "with-support" : "first-try"]),
        );
        onComplete({ outcome: missed.size === 0 ? "first-try" : "with-support", itemIds: exercise.itemIds, perItem });
      }
      return;
    }
    setMissed((prev) => new Set([...prev, selected]));
    setMessage("Not a pair yet. Look at the Arabic again, or try another meaning.");
  };

  return (
    <ExerciseShell prompt={exercise.prompt} instruction="Select an Arabic phrase, then its meaning.">
      <div className={styles.matchGrid}>
        <ul className={styles.matchColumn} role="list" aria-label="Arabic">
          {items.map((item) => {
            const done = matched.has(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={[styles.matchCard, selected === item.id && styles.matchSelected, done && styles.matchDone]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => !done && setSelected(item.id)}
                  aria-disabled={done}
                  aria-pressed={selected === item.id}
                >
                  <span lang="ar" dir="rtl" className={styles.matchArabic}>
                    {item.ar}
                  </span>
                  {done ? <Icon name="check" size={18} title="Matched" /> : null}
                </button>
              </li>
            );
          })}
        </ul>
        <ul className={styles.matchColumn} role="list" aria-label="Meanings">
          {meanings.map((item) => {
            const done = matched.has(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={[styles.matchCard, done && styles.matchDone].filter(Boolean).join(" ")}
                  onClick={() => chooseMeaning(item.id)}
                  aria-disabled={done || !selected}
                >
                  <span>{item.meaning}</span>
                  {done ? <Icon name="check" size={18} title="Matched" /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <LiveRegion>
        {message && !complete ? (
          <Feedback tone={message.startsWith("Matched") ? "success" : "retry"} title={message.startsWith("Matched") ? "A pair" : undefined}>
            {message}
          </Feedback>
        ) : null}
        {complete ? (
          <Feedback tone="success" title="All matched">
            {missed.size > 0 ? <p>The ones that took a second try will come back in your next review.</p> : null}
          </Feedback>
        ) : null}
      </LiveRegion>
    </ExerciseShell>
  );
}
