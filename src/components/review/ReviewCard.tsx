"use client";

import { useState } from "react";
import type { ReviewQuestion } from "@/lib/review";
import type { Outcome } from "@/lib/srs";
import { UI, type Label } from "@/lib/uiText";
import { ArabicText } from "@/components/arabic/ArabicText";
import { AudioControls } from "@/components/arabic/AudioControls";
import { Feedback, LiveRegion } from "@/components/exercises/Feedback";
import { OptionList } from "@/components/exercises/OptionList";
import { Bi } from "@/components/ui/Bi";
import styles from "@/components/exercises/exercises.module.css";

const PROMPT: Record<ReviewQuestion["mode"], Label> = {
  meaning: { ar: "ما معنى هذا؟", en: "What does this mean?" },
  listen: { ar: "استمع. ما المعنى؟", en: "Listen. What does it mean?" },
  produce: { ar: "كيف تقولها بالعربية؟", en: "How do you say it in Arabic?" },
};

/** One retrieval item, in a different form from last time. */
export function ReviewCard({ question, onDone }: { question: ReviewQuestion; onDone: (outcome: Outcome) => void }) {
  const { item, mode, options, answer } = question;
  const [ruledOut, setRuledOut] = useState<ReadonlySet<number>>(new Set());
  const [result, setResult] = useState<Outcome | null>(null);
  const [showText, setShowText] = useState(false);

  const finish = (outcome: Outcome) => {
    setResult(outcome);
    onDone(outcome);
  };

  const pick = (index: number) => {
    if (index === answer) finish(ruledOut.size === 0 && !showText ? "first-try" : "with-support");
    else setRuledOut((prev) => new Set([...prev, index]));
  };

  return (
    <section className={styles.shell}>
      <h2 className={styles.prompt}>
        <Bi t={PROMPT[mode]} />
      </h2>
      {mode === "meaning" ? (
        <ArabicText ar={item.ar} translit={item.translit} itemId={item.id} size="lg" translitMode={ruledOut.size > 0 ? "show" : "tap"} />
      ) : null}
      {mode === "listen" ? (
        <>
          <AudioControls text={item.ar} />
          {showText || result ? (
            <p lang="ar" style={{ fontSize: "var(--text-arabic)" }}>
              {item.ar}
            </p>
          ) : (
            <p>
              <button type="button" data-variant="help" onClick={() => setShowText(true)}>
                <Bi t={UI.showText} layout="inline" />
              </button>
            </p>
          )}
        </>
      ) : null}
      {mode === "produce" ? (
        <p lang="en" className={styles.prompt}>
          “{item.meaning}”
        </p>
      ) : null}
      <OptionList
        options={options.map((o) => ({ key: o, label: o, arabic: mode === "produce" }))}
        correctIndex={result ? answer : null}
        ruledOut={ruledOut}
        locked={result !== null}
        onPick={pick}
      />
      <LiveRegion>
        {ruledOut.size > 0 && !result ? (
          <Feedback tone="retry">
            <p lang="en">Pronunciation: {item.translit}</p>
          </Feedback>
        ) : null}
        {result ? (
          <Feedback tone={result === "shown" ? "shown" : "success"} title={result === "with-support" ? UI.gotIt : undefined}>
            <ArabicText ar={item.ar} translit={item.translit} meaning={item.meaning} audio={false} translitMode="show" />
          </Feedback>
        ) : null}
      </LiveRegion>
      {ruledOut.size > 0 && !result ? (
        <p>
          <button type="button" data-variant="help" onClick={() => finish("shown")}>
            <Bi t={UI.showAnswer} layout="inline" />
          </button>
        </p>
      ) : null}
    </section>
  );
}
