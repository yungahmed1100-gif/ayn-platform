"use client";

import { useState } from "react";
import type { Letter } from "@/content/schema";
import { useSpeech } from "@/lib/audio/useSpeech";
import { Icon } from "@/components/ui/Icon";
import styles from "./lesson.module.css";

const POSITIONS = ["isolated", "initial", "medial", "final"] as const;
const POSITION_LABEL: Record<(typeof POSITIONS)[number], string> = {
  isolated: "On its own",
  initial: "Start of word",
  medial: "Middle",
  final: "End",
};

interface LetterFormsProps {
  title: string;
  intro: string;
  letters: readonly Letter[];
}

/** Explore each letter's four positional forms; tap to hear it. */
export function LetterForms({ title, intro, letters }: LetterFormsProps) {
  const [active, setActive] = useState(0);
  const { speak, status } = useSpeech();
  const letter = letters[active];
  const canSpeak = status === "ready";

  return (
    <section className={styles.panel}>
      <h2 className={styles.stepTitle}>{title}</h2>
      <p className={styles.lead}>{intro}</p>

      <div className={styles.letterTabs} role="tablist" aria-label="Letters">
        {letters.map((l, i) => (
          <button
            key={l.char}
            type="button"
            role="tab"
            id={`letter-tab-${i}`}
            aria-selected={i === active}
            aria-controls="letter-panel"
            tabIndex={i === active ? 0 : -1}
            className={styles.letterTab}
            onClick={() => setActive(i)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                event.preventDefault();
                const delta = event.key === "ArrowRight" ? 1 : -1;
                const next = (active + delta + letters.length) % letters.length;
                setActive(next);
                document.getElementById(`letter-tab-${next}`)?.focus();
              }
            }}
          >
            <span lang="ar">{l.char}</span>
            <span className="visually-hidden">{l.name}</span>
          </button>
        ))}
      </div>

      <div id="letter-panel" role="tabpanel" aria-labelledby={`letter-tab-${active}`} className={styles.letterPanel}>
        <div className={styles.letterHead}>
          <p className={styles.letterName}>{letter.name}</p>
          <p className={styles.letterSound}>Sounds like {letter.sound}</p>
          {letter.note ? <p className={styles.letterNote}>{letter.note}</p> : null}
        </div>
        <ul className={styles.forms} role="list" dir="rtl">
          {POSITIONS.map((position) => (
            <li key={position}>
              <button
                type="button"
                className={styles.formCard}
                onClick={() => canSpeak && void speak(letter.char, { rate: 0.8 })}
                aria-label={`${POSITION_LABEL[position]}: ${letter.name}${canSpeak ? ", play sound" : ""}`}
              >
                <span lang="ar" className={styles.formGlyph}>
                  {letter.forms[position]}
                </span>
                <span className={styles.formLabel} dir="ltr">
                  {POSITION_LABEL[position]}
                </span>
                {canSpeak ? <Icon name="play" size={14} className={styles.formPlay} /> : null}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
