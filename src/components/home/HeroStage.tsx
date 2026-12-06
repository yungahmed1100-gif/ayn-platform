"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useSpeech } from "@/lib/audio/useSpeech";
import { AynMark } from "@/components/brand/AynMark";
import { ArabicParticles } from "./ArabicParticles";
import { PARTICLE_WORDS } from "./particles/words";
import styles from "./hero.module.css";

interface Letter {
  ch: string;
  name: string;
  translit: string;
  /** Parallax depth: larger moves further with the pointer. */
  depth: number;
  slot: "a" | "b" | "c" | "d";
}

const LETTERS: readonly Letter[] = [
  { ch: "ع", name: "عَيْن", translit: "ʿayn", depth: 8, slot: "a" },
  { ch: "ر", name: "رَاء", translit: "rāʾ", depth: 5, slot: "b" },
  { ch: "ب", name: "بَاء", translit: "bāʾ", depth: 10, slot: "c" },
  { ch: "ي", name: "يَاء", translit: "yāʾ", depth: 6, slot: "d" },
];

/** Pointer parallax only for a fine pointer and when motion is welcome. */
function useParallax(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ok = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        el.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [ref]);
}

/**
 * The layered hero: glow, watermark, three.js particle words, gold mark and tappable letters,
 * each at its own depth. Tapping a letter makes the particles spell it; tapping again lets go.
 */
export function HeroStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<Letter | null>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [sceneReady, setSceneReady] = useState(false);
  const { speak } = useSpeech();
  useParallax(ref);
  const word = PARTICLE_WORDS[wordIndex];

  const pick = (letter: Letter) => {
    if (picked?.ch === letter.ch) {
      setPicked(null);
      return;
    }
    setPicked(letter);
    void speak(letter.name);
  };

  return (
    <section
      ref={ref}
      className={styles.hero}
      data-scene={sceneReady ? "ready" : undefined}
      aria-labelledby="hero-heading"
    >
      <div className={`${styles.layer} ${styles.glow}`} style={{ "--depth": -8 } as CSSProperties} aria-hidden="true" />
      <div
        className={`${styles.layer} ${styles.watermark}`}
        style={{ "--depth": -16 } as CSSProperties}
        aria-hidden="true"
      >
        <AynMark variant="ivory" height={720} />
      </div>
      <ArabicParticles
        heroRef={ref}
        stageRef={stageRef}
        focusText={picked?.ch ?? null}
        onWord={setWordIndex}
        onReady={() => setSceneReady(true)}
      />

      <div className={styles.text}>{children}</div>

      <div ref={stageRef} className={styles.stage}>
        <div className={`${styles.layer} ${styles.mark}`} style={{ "--depth": 6 } as CSSProperties}>
          <AynMark variant="gold" height={360} priority label="ع" />
        </div>
        {LETTERS.map((l) => (
          <span
            key={l.ch}
            className={`${styles.layer} ${styles.tileSlot}`}
            data-slot={l.slot}
            style={{ "--depth": l.depth } as CSSProperties}
          >
            <button
              type="button"
              className={styles.tile}
              aria-pressed={picked?.ch === l.ch}
              aria-label={`${l.ch} · ${l.translit}`}
              onClick={() => pick(l)}
            >
              <span lang="ar">{l.ch}</span>
            </button>
          </span>
        ))}
        <p className={styles.wordPlate} data-show={sceneReady && !picked} aria-hidden="true">
          <span key={word.label} lang="ar" className={styles.wordPlateAr}>
            {word.label}
          </span>
          <span lang="en">
            {word.translit} · {word.meaning}
          </span>
        </p>
        <p className={styles.caption} aria-live="polite">
          {picked ? (
            <>
              <span lang="ar" className={styles.captionAr}>
                {picked.ch} · {picked.name}
              </span>{" "}
              <span lang="en">{picked.translit}</span>
            </>
          ) : (
            <>
              <span lang="ar">اضغط حرفًا</span> <span lang="en">Tap a letter</span>
            </>
          )}
        </p>
      </div>
    </section>
  );
}
