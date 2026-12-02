"use client";

import { useMemo, useState } from "react";
import type { Exercise } from "@/content/schema";
import { stableShuffle } from "@/lib/review";
import { RichText } from "@/components/arabic/RichText";
import { ArabicText } from "@/components/arabic/ArabicText";
import { buttonClass } from "@/components/ui/button";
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
        (tile) => tile.key,
      ),
    [exercise],
  );
  const attempts = useAttempts();
  const [placed, setPlaced] = useState<readonly Tile[]>([]);

  const place = (tile: Tile) => {
    if (attempts.done || placed.some((t) => t.key === tile.key)) return;
    setPlaced((prev) => [...prev, tile]);
  };
  const remove = (key: string) => {
    if (attempts.done) return;
    setPlaced((prev) => prev.filter((t) => t.key !== key));
  };

  const check = () => {
    const correct =
      placed.length === exercise.answer.length && placed.every((tile, i) => tile.text === exercise.answer[i]);
    if (correct) {
      attempts.solve();
      onComplete({ outcome: attempts.misses === 0 ? "first-try" : "with-support", itemIds: exercise.itemIds });
      return;
    }
    attempts.miss();
    // Support ladder: from the second miss, keep the correct opening words in place.
    if (attempts.misses >= 1) {
      const keep: Tile[] = [];
      for (let i = 0; i < exercise.answer.length; i += 1) {
        const tile = placed[i];
        if (!tile || tile.text !== exercise.answer[i]) break;
        keep.push(tile);
      }
      setPlaced(keep);
    }
  };

  const showAnswer = () => {
    attempts.reveal();
    onComplete({ outcome: "shown", itemIds: exercise.itemIds });
  };

  const sentence = exercise.answer.join(" ");
  const placedKeys = new Set(placed.map((t) => t.key));

  return (
    <ExerciseShell
      prompt={<RichText text={exercise.prompt} />}
      instruction="Tap the words in order. Arabic reads from right to left, so your sentence grows leftwards."
    >
      <div className={styles.buildAnswer} lang="ar" dir="rtl" aria-label="Your sentence">
        {placed.length === 0 ? (
          <span className={styles.buildPlaceholder} dir="ltr" lang="en">
            Your sentence appears here
          </span>
        ) : (
          placed.map((tile) => (
            <button
              key={tile.key}
              type="button"
              className={`${styles.tile} ${styles.tilePlaced}`}
              onClick={() => remove(tile.key)}
              aria-disabled={attempts.done}
              aria-label={`${tile.text}: remove`}
            >
              {tile.text}
            </button>
          ))
        )}
      </div>

      <div className={styles.tileBank} lang="ar" dir="rtl" aria-label="Words to use">
        {tiles.map((tile) => (
          <button
            key={tile.key}
            type="button"
            className={styles.tile}
            onClick={() => place(tile)}
            aria-disabled={attempts.done || placedKeys.has(tile.key)}
          >
            {tile.text}
          </button>
        ))}
      </div>

      {!attempts.done ? (
        <div className={styles.actions}>
          <button type="button" className={buttonClass("dark", { small: true })} onClick={check} disabled={placed.length === 0}>
            Check
          </button>
          {attempts.state === "retry" ? (
            <button type="button" className={styles.textButton} onClick={showAnswer}>
              Show me the answer
            </button>
          ) : null}
        </div>
      ) : null}

      <LiveRegion>
        {attempts.state === "retry" ? (
          <Feedback tone="retry">
            <p>
              <RichText text={exercise.hint} />
            </p>
            {attempts.misses >= 2 ? <p>The words that were already right are kept in place.</p> : null}
          </Feedback>
        ) : null}
        {attempts.done ? (
          <Feedback tone={attempts.state === "shown" ? "shown" : "success"} title={attempts.state === "shown" ? undefined : "That's it"}>
            <ArabicText ar={sentence} />
          </Feedback>
        ) : null}
      </LiveRegion>
    </ExerciseShell>
  );
}
