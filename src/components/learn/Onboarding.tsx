"use client";

import { useId, useRef, useState } from "react";
import { UI } from "@/lib/uiText";
import { ProfileSchema, type Profile } from "@/stores/progressModel";
import { Bi } from "@/components/ui/Bi";
import { QUESTIONS } from "./questions";
import layout from "@/styles/layout.module.css";
import styles from "./learn.module.css";

interface OnboardingProps {
  initial: Profile | null;
  onDone: (profile: Profile) => void;
}

/** One question per screen with native radio buttons. Answers stay in this browser. */
export function Onboarding({ initial, onDone }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Profile>>(initial ?? {});
  const legendRef = useRef<HTMLHeadingElement>(null);
  const name = useId();
  const question = QUESTIONS[step];
  const value = answers[question.key];
  const last = step === QUESTIONS.length - 1;

  const go = (next: number) => {
    setStep(next);
    window.requestAnimationFrame(() => legendRef.current?.focus());
  };

  return (
    <form
      className={layout.page}
      onSubmit={(event) => {
        event.preventDefault();
        if (!value) return;
        if (!last) return go(step + 1);
        const parsed = ProfileSchema.safeParse(answers);
        if (parsed.success) onDone(parsed.data);
      }}
    >
      <p className={styles.counter}>
        <label htmlFor="setup-progress" lang="en">
          {step + 1}/{QUESTIONS.length}
        </label>
        <progress id="setup-progress" max={QUESTIONS.length} value={step + 1} />
      </p>
      <fieldset className={styles.fieldset}>
        <legend>
          <h1 ref={legendRef} tabIndex={-1} className={styles.question}>
            <Bi t={question.title} />
          </h1>
        </legend>
        {question.options.map((option) => (
          <label key={String(option.value)} className={styles.choice}>
            <input
              type="radio"
              name={`${name}-${question.key}`}
              value={String(option.value)}
              checked={value === option.value}
              onChange={() => setAnswers((prev) => ({ ...prev, [question.key]: option.value }))}
            />{" "}
            <Bi t={option.label} layout="inline" />
          </label>
        ))}
      </fieldset>
      <p className={styles.actions}>
        <button type="submit" data-variant="primary" disabled={!value}>
          <Bi t={last ? UI.start : UI.next} layout="inline" />
        </button>
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)}>
            <Bi t={UI.back} layout="inline" />
          </button>
        ) : null}
      </p>
    </form>
  );
}
