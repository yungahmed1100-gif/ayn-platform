"use client";

import { useId, useRef, useState } from "react";
import { ProfileSchema, type Profile } from "@/stores/progressModel";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/button";
import { QUESTIONS } from "./questions";
import styles from "./learn.module.css";

interface OnboardingProps {
  initial: Profile | null;
  onDone: (profile: Profile) => void;
}

/** One question per screen. Nothing personal is asked; answers stay in this browser. */
export function Onboarding({ initial, onDone }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Profile>>(initial ?? {});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const groupId = useId();
  const question = QUESTIONS[step];
  const value = answers[question.key];
  const last = step === QUESTIONS.length - 1;

  const go = (next: number) => {
    setStep(next);
    window.requestAnimationFrame(() => headingRef.current?.focus());
  };

  const submit = () => {
    const parsed = ProfileSchema.safeParse(answers);
    if (parsed.success) onDone(parsed.data);
  };

  return (
    <section className={styles.onboarding} aria-labelledby={`${groupId}-title`}>
      <p className={styles.eyebrow}>
        Set up your path · Question {step + 1} of {QUESTIONS.length}
      </p>
      <div className={styles.dots} aria-hidden="true">
        {QUESTIONS.map((q, i) => (
          <span key={q.key} className={[styles.dot, i <= step && styles.dotOn].filter(Boolean).join(" ")} />
        ))}
      </div>

      <form
        className={styles.questionForm}
        onSubmit={(event) => {
          event.preventDefault();
          if (!value) return;
          if (last) submit();
          else go(step + 1);
        }}
      >
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>
            <h1 id={`${groupId}-title`} ref={headingRef} tabIndex={-1} className={styles.question}>
              {question.title}
            </h1>
          </legend>
          {question.help ? <p className={styles.help}>{question.help}</p> : null}
          <div className={styles.choices}>
            {question.options.map((option) => {
              const id = `${groupId}-${question.key}-${String(option.value)}`;
              const checked = value === option.value;
              return (
                <label key={String(option.value)} htmlFor={id} className={[styles.choice, checked && styles.choiceOn].filter(Boolean).join(" ")}>
                  <input
                    id={id}
                    type="radio"
                    name={question.key}
                    value={String(option.value)}
                    checked={checked}
                    onChange={() => setAnswers((prev) => ({ ...prev, [question.key]: option.value }))}
                    className={styles.radio}
                  />
                  <span className={styles.choiceText}>
                    <span className={styles.choiceLabel}>
                      {option.label}
                      {option.recommended ? <span className={styles.recommended}>Recommended</span> : null}
                    </span>
                    {option.detail ? <span className={styles.choiceDetail}>{option.detail}</span> : null}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className={styles.formActions}>
          {step > 0 ? (
            <button type="button" className={buttonClass("quiet")} onClick={() => go(step - 1)}>
              <Icon name="arrow-left" size={18} /> Back
            </button>
          ) : null}
          <button type="submit" className={buttonClass("primary")} disabled={!value}>
            {last ? "Build my path" : "Next"} <Icon name="arrow-right" size={18} />
          </button>
        </div>
      </form>
      <p className={styles.privacy}>Your answers and progress are saved only in this browser.</p>
    </section>
  );
}
