"use client";

import type { Step } from "@/content/schema";
import { ArabicText } from "@/components/arabic/ArabicText";
import { ExerciseRenderer } from "./ExerciseRenderer";
import type { ExerciseResult } from "@/components/exercises/types";
import styles from "./lesson.module.css";

type Notice = Extract<Step, { kind: "notice" }>;

interface NoticeStepProps {
  step: Notice;
  onComplete: (result: ExerciseResult) => void;
}

/** Input first: a short, real piece of Arabic, then one meaning-focused question. */
export function NoticeStep({ step, onComplete }: NoticeStepProps) {
  return (
    <div className={styles.stack}>
      <section className={styles.panel}>
        <h2 className={styles.stepTitle}>{step.title}</h2>
        <p className={styles.lead}>{step.setting}</p>
        <ol className={styles.dialogue} role="list">
          {step.lines.map((line, i) => (
            <li key={i} className={styles.dialogueLine}>
              <ArabicText label={line.speaker} ar={line.ar} translit={line.translit} size="lg" />
              <details className={styles.meaningToggle}>
                <summary>Meaning</summary>
                <p>{line.meaning}</p>
              </details>
            </li>
          ))}
        </ol>
      </section>
      <ExerciseRenderer exercise={step.question} onComplete={onComplete} />
    </div>
  );
}
