"use client";

import type { Step } from "@/content/schema";
import { UI } from "@/lib/uiText";
import { ArabicText } from "@/components/arabic/ArabicText";
import { Bi } from "@/components/ui/Bi";
import type { ExerciseResult } from "@/components/exercises/types";
import { ExerciseRenderer } from "./ExerciseRenderer";
import styles from "./lesson.module.css";

type Notice = Extract<Step, { kind: "notice" }>;

/** Input first: a short, real piece of Arabic, then one meaning question. */
export function NoticeStep({ step, onComplete }: { step: Notice; onComplete: (result: ExerciseResult) => void }) {
  return (
    <div className={styles.section}>
      <p lang="en" className="muted">
        {step.setting}
      </p>
      <ol className={styles.dialogue}>
        {step.lines.map((line, i) => (
          <li key={i}>
            <ArabicText label={line.speaker} ar={line.ar} translit={line.translit} size="lg" />
            <details>
              <summary>
                <Bi t={UI.meaning} layout="inline" />
              </summary>
              <p lang="en">{line.meaning}</p>
            </details>
          </li>
        ))}
      </ol>
      <ExerciseRenderer exercise={step.question} onComplete={onComplete} />
    </div>
  );
}
