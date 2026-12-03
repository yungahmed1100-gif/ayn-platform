"use client";

import { useId, useState, type CSSProperties } from "react";
import { LETTER_SHAPES, POSITIONS } from "@/content/letterShapes";
import { AudioControls } from "@/components/arabic/AudioControls";
import { Bi } from "@/components/ui/Bi";
import styles from "./home.module.css";

/** One letter, four shapes: native select + range slider drive a stack of layered cards. */
export function LetterShapes() {
  const id = useId();
  const [letterIndex, setLetterIndex] = useState(0);
  const [pos, setPos] = useState(1);
  const shape = LETTER_SHAPES[letterIndex];
  const position = POSITIONS[pos];
  const example = position.key === "isolated" ? null : shape.examples[position.key];

  return (
    <section className={`${styles.section} ${styles.reveal}`} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className={styles.sectionTitle}>
        <Bi t={{ ar: "حرف واحد، أربعة أشكال", en: "One letter, four shapes" }} />
      </h2>

      <div className={styles.shapes}>
        <div className={styles.shapeControls}>
          <label htmlFor={`${id}-letter`}>
            <Bi t={{ ar: "الحرف", en: "Letter" }} />
          </label>
          <select id={`${id}-letter`} value={letterIndex} onChange={(e) => setLetterIndex(Number(e.target.value))}>
            {LETTER_SHAPES.map((s, i) => (
              <option key={s.letter} value={i}>
                {s.letter} · {s.translit}
              </option>
            ))}
          </select>

          <label htmlFor={`${id}-pos`}>
            <Bi t={{ ar: "مكانه في الكلمة", en: "Place in the word" }} />
          </label>
          <input
            id={`${id}-pos`}
            type="range"
            min={0}
            max={POSITIONS.length - 1}
            step={1}
            value={pos}
            aria-valuetext={`${position.en} · ${position.ar}`}
            onChange={(e) => setPos(Number(e.target.value))}
            className={styles.range}
          />
          <p className={styles.rangeLabel}>
            <Bi t={position} layout="inline" />
          </p>
        </div>

        <div className={styles.stack} aria-hidden="true">
          {POSITIONS.map((p, i) => {
            const d = i - pos;
            return (
              <span
                key={p.key}
                lang="ar"
                className={styles.stackCard}
                data-front={d === 0}
                style={{ "--d": d, "--abs": Math.abs(d) } as CSSProperties}
              >
                {shape.forms[p.key]}
              </span>
            );
          })}
        </div>

        <div className={styles.example} aria-live="polite">
          {example ? (
            <>
              <p lang="ar" className={styles.exampleWord}>
                {example.ar}
              </p>
              <p lang="en" className="muted">
                {example.meaning}
              </p>
              <AudioControls text={example.ar} />
            </>
          ) : (
            <>
              <p lang="ar" className={styles.exampleWord}>
                {shape.letter} · {shape.name}
              </p>
              <p lang="en" className="muted">
                {shape.translit}
              </p>
              <AudioControls text={shape.name} />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
