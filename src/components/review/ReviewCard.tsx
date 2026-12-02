"use client";

import { useState } from "react";
import type { ReviewQuestion } from "@/lib/review";
import type { Outcome } from "@/lib/srs";
import { ArabicText } from "@/components/arabic/ArabicText";
import { AudioControls } from "@/components/arabic/AudioControls";
import { Feedback, LiveRegion } from "@/components/exercises/Feedback";
import { Icon } from "@/components/ui/Icon";
import styles from "@/components/exercises/exercises.module.css";
import reviewStyles from "./review.module.css";

interface ReviewCardProps {
  question: ReviewQuestion;
  onDone: (outcome: Outcome) => void;
}

const PROMPT: Record<ReviewQuestion["mode"], string> = {
  meaning: "What does this mean?",
  listen: "Listen. What does it mean?",
  produce: "How do you say this in Arabic?",
};

/** One retrieval item. The form changes between reviews so recall works in a new context. */
export function ReviewCard({ question, onDone }: ReviewCardProps) {
  const { item, mode, options, answer } = question;
  const [ruledOut, setRuledOut] = useState<ReadonlySet<number>>(new Set());
  const [result, setResult] = useState<Outcome | null>(null);
  const [showText, setShowText] = useState(false);

  const pick = (index: number) => {
    if (result || ruledOut.has(index)) return;
    if (index === answer) {
      const outcome: Outcome = ruledOut.size === 0 && !showText ? "first-try" : "with-support";
      setResult(outcome);
      onDone(outcome);
      return;
    }
    setRuledOut((prev) => new Set([...prev, index]));
  };

  const reveal = () => {
    setResult("shown");
    onDone("shown");
  };

  return (
    <section className={styles.shell}>
      <h2 className={styles.prompt}>{PROMPT[mode]}</h2>

      {mode === "meaning" ? (
        <div className={styles.stimulus}>
          <ArabicText ar={item.ar} translit={item.translit} itemId={item.id} size="lg" translitMode={ruledOut.size > 0 ? "show" : "tap"} />
        </div>
      ) : null}
      {mode === "listen" ? (
        <div className={styles.listenPanel}>
          <span className={styles.listenIcon}>
            <Icon name="ear" size={28} />
          </span>
          <AudioControls text={item.ar} label="Listen" />
          {showText || result ? (
            <p lang="ar" dir="rtl" className={styles.listenText}>
              {item.ar}
            </p>
          ) : (
            <button type="button" className={styles.textButton} onClick={() => setShowText(true)}>
              Show the Arabic text
            </button>
          )}
        </div>
      ) : null}
      {mode === "produce" ? (
        <p className={reviewStyles.produce}>&ldquo;{item.meaning}&rdquo;</p>
      ) : null}

      <ul className={styles.options} role="list">
        {options.map((option, index) => {
          const isCorrect = result !== null && index === answer;
          const isOut = ruledOut.has(index);
          return (
            <li key={option}>
              <button
                type="button"
                className={[styles.option, isCorrect && styles.optionCorrect, isOut && styles.optionOut].filter(Boolean).join(" ")}
                onClick={() => pick(index)}
                aria-disabled={result !== null || isOut}
              >
                {mode === "produce" ? (
                  <span lang="ar" dir="rtl" className={styles.optionArabic}>
                    {option}
                  </span>
                ) : (
                  <span>{option}</span>
                )}
                {isCorrect ? <Icon name="check" size={20} title="Correct answer" /> : null}
                {isOut ? <Icon name="close" size={18} title="Not this one" /> : null}
              </button>
            </li>
          );
        })}
      </ul>

      <LiveRegion>
        {ruledOut.size > 0 && !result ? (
          <Feedback tone="retry">
            <p>Not quite. {mode === "produce" ? `It starts with the sound “${item.translit.split(/[\s-]/)[0]}”.` : `Pronunciation: ${item.translit}.`}</p>
          </Feedback>
        ) : null}
        {result ? (
          <Feedback tone={result === "shown" ? "shown" : "success"} title={result === "first-try" ? "Remembered" : result === "with-support" ? "Got there" : undefined}>
            <ArabicText ar={item.ar} translit={item.translit} meaning={item.meaning} audio={false} translitMode="show" />
          </Feedback>
        ) : null}
      </LiveRegion>

      {ruledOut.size > 0 && !result ? (
        <button type="button" className={styles.textButton} onClick={reveal}>
          Show me the answer
        </button>
      ) : null}
    </section>
  );
}
