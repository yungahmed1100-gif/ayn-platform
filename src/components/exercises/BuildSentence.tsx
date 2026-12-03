"use client";

import { useMemo, useState } from "react";
import type { Exercise } from "@/content/schema";
import { stableShuffle } from "@/lib/review";
import { UI } from "@/lib/uiText";
import { ArabicText } from "@/components/arabic/ArabicText";
import { RichText } from "@/components/arabic/RichText";
import { Bi } from "@/components/ui/Bi";
import { ExerciseShell } from "./ExerciseShell";
import { Feedback, LiveRegion } from "./Feedback";
import { useAttempts } from "./useAttempts";
import type { ExerciseProps } from "./types";
import styles from "./exercises.module.css";

type Build = Extract<Exercise, { type: "build" }>;

interface Tile {
  key: string;
  text: string;
}

export function BuildSentence({ exercise, onComplete }: ExerciseProps<Build>) {
  const tiles = useMemo<Tile[]>(
    () =>
      stableShuffle(
        [...exercise.answer, ...exercise.distractors].map((text, i) => ({ key: `${i}-${text}`, text })),
        exercise.prompt,
        (t) => t.key,
      ),
    [exercise],
  );
  const attempts = useAttempts();
  const [placed, setPlaced] = useState<readonly Tile[]>([]);
  const placedKeys = new Set(placed.map((t) => t.key));

  const place = (tile: Tile) => {
    if (attempts.done || placedKeys.has(tile.key)) return;
    setPlaced((prev) => [...prev, tile]);
  };
  const remove = (key: string) => {
    if (!attempts.done) setPlaced((prev) => prev.filter((t) => t.key !== key));
  };

  const check = () => {
    const ok = placed.length === exercise.answer.length && placed.every((t, i) => t.text === exercise.answer[i]);
    if (ok) {
      attempts.solve();
      onComplete({ outcome: attempts.misses === 0 ? "first-try" : "with-support", itemIds: exercise.itemIds });
      return;
    }
    attempts.miss();
    if (attempts.misses >= 1) {
      // Second miss onwards: keep the correct opening words.
      const keep: Tile[] = [];
      for (let i = 0; i < exercise.answer.length && placed[i]?.text === exercise.answer[i]; i += 1) keep.push(placed[i]);
      setPlaced(keep);
    }
  };

  const showAnswer = () => {
    attempts.reveal();
    onComplete({ outcome: "shown", itemIds: exercise.itemIds });
  };

  return (
    <ExerciseShell prompt={<RichText text={exercise.prompt} />}>
      <p lang="ar" className={styles.sentence} aria-label="Your sentence">
        {placed.length === 0 ? <span className="muted">…</span> : null}
        {placed.map((tile) => (
          <button key={tile.key} type="button" data-variant="key" onClick={() => remove(tile.key)} aria-disabled={attempts.done} aria-label={`${tile.text}: remove`}>
            {tile.text}
          </button>
        ))}
      </p>
      <p lang="ar" className={styles.bank} aria-label="Words">
        {tiles.map((tile) => (
          <button key={tile.key} type="button" data-variant="key" onClick={() => place(tile)} aria-disabled={attempts.done || placedKeys.has(tile.key)}>
            {tile.text}
          </button>
        ))}
      </p>
      {!attempts.done ? (
        <p className={styles.actions}>
          <button type="button" data-variant="primary" onClick={check} disabled={placed.length === 0}>
            <Bi t={UI.check} layout="inline" />
          </button>
          {attempts.state === "retry" ? (
            <button type="button" data-variant="help" onClick={showAnswer}>
              <Bi t={UI.showAnswer} layout="inline" />
            </button>
          ) : null}
        </p>
      ) : null}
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
            <ArabicText ar={exercise.answer.join(" ")} />
          </Feedback>
        ) : null}
      </LiveRegion>
    </ExerciseShell>
  );
}
