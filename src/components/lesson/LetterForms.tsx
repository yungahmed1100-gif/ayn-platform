"use client";

import { useId, useState } from "react";
import type { Letter } from "@/content/schema";
import { POSITIONS } from "@/content/letterShapes";
import { useSpeech } from "@/lib/audio/useSpeech";
import { Bi } from "@/components/ui/Bi";
import styles from "./lesson.module.css";

/** Pick a letter with native radio buttons; tap a form to hear it. */
export function LetterForms({ title, letters }: { title: string; letters: readonly Letter[] }) {
  const name = useId();
  const [active, setActive] = useState(0);
  const { speak, status } = useSpeech();
  const letter = letters[active];

  return (
    <section className={styles.section}>
      <h2 lang="en">{title}</h2>
      <fieldset className={styles.letterPicker}>
        <legend>
          <Bi t={{ ar: "الحرف", en: "Letter" }} layout="inline" />
        </legend>
        {letters.map((l, i) => (
          <label key={l.char} lang="ar" className={styles.letterOption}>
            <input type="radio" name={name} checked={i === active} onChange={() => setActive(i)} /> {l.char}
            <span className="visually-hidden" lang="en">
              {l.name}
            </span>
          </label>
        ))}
      </fieldset>
      <p lang="en">
        <strong>{letter.name}</strong>: {letter.sound}
        {letter.note ? ` · ${letter.note}` : ""}
      </p>
      <table className={styles.forms}>
        <thead>
          <tr>
            {POSITIONS.map(({ key, ar, en }) => (
              <th key={key} scope="col">
                <Bi t={{ ar, en }} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            {POSITIONS.map(({ key }) => (
              <td key={key}>
                <button
                  type="button"
                  data-variant="key"
                  lang="ar"
                  onClick={() => status === "ready" && void speak(letter.char, { rate: 0.8 })}
                >
                  {letter.forms[key]}
                </button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </section>
  );
}
