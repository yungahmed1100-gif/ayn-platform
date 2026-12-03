"use client";

import styles from "./exercises.module.css";

export interface OptionView {
  key: string;
  label: string;
  arabic?: boolean;
  sub?: string;
}

interface OptionListProps {
  options: readonly OptionView[];
  correctIndex: number | null;
  ruledOut: ReadonlySet<number>;
  locked: boolean;
  onPick: (index: number) => void;
  label?: string;
}

/** Answer options as plain native buttons. Ruled-out options stay focusable (aria-disabled). */
export function OptionList({ options, correctIndex, ruledOut, locked, onPick, label }: OptionListProps) {
  return (
    <ul className={styles.options} aria-label={label}>
      {options.map((option, index) => {
        const out = ruledOut.has(index);
        const right = correctIndex === index;
        return (
          <li key={option.key}>
            <button
              type="button"
              data-variant="option"
              data-state={right ? "correct" : out ? "out" : undefined}
              aria-disabled={locked || out}
              onClick={() => !locked && !out && onPick(index)}
              className={option.arabic ? styles.optionArabic : undefined}
            >
              <span lang={option.arabic ? "ar" : "en"}>{option.label}</span>
              {option.sub ? (
                <>
                  {" "}
                  <span lang="en" className={styles.sub}>
                    {option.sub}
                  </span>
                </>
              ) : null}
              {right ? <span aria-label="correct"> ✓</span> : null}
              {out ? <span aria-label="not this one"> ✗</span> : null}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
