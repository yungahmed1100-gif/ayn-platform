"use client";

import { useEffect, useEffectEvent, useRef, type RefObject } from "react";
import { MOTION_EVENT, isMotionPaused } from "@/components/ui/MotionToggle";
import type { Layout, ParticleScene } from "./particles/scene";
import { PARTICLE_WORDS } from "./particles/words";
import styles from "./hero.module.css";

const COUNT_LARGE = 4200;
const COUNT_SMALL = 2400;
const SMALL_SCREEN = 700;
const MAX_WORD_WIDTH = 560;
/** Share of the stage the word may span, leaving the corner tiles clear. */
const WORD_SHARE = 0.8;

interface ArabicParticlesProps {
  heroRef: RefObject<HTMLElement | null>;
  stageRef: RefObject<HTMLElement | null>;
  /** A tapped letter to hold; null lets the words cycle. */
  focusText: string | null;
  onWord: (index: number) => void;
  onReady: () => void;
}

function measure(hero: HTMLElement, stage: HTMLElement): Layout {
  const h = hero.getBoundingClientRect();
  const s = stage.getBoundingClientRect();
  return {
    width: Math.max(1, h.width),
    height: Math.max(1, h.height),
    anchorX: s.left - h.left + s.width / 2,
    anchorY: s.top - h.top + s.height * 0.46,
    wordWidth: Math.min(s.width * WORD_SHARE, MAX_WORD_WIDTH),
  };
}

/**
 * Gold particles that spell Arabic words across the hero. three.js loads after first paint
 * (dynamic import), so the gold mark is the LCP and stays as the fallback without WebGL.
 */
export function ArabicParticles({ heroRef, stageRef, focusText, onWord, onReady }: ArabicParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<ParticleScene | null>(null);
  const handleWord = useEffectEvent((index: number) => onWord(index));
  const handleReady = useEffectEvent(() => onReady());

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!canvas || !hero || !stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let visible = true;
    let cancelled = false;
    const wantsMotion = () => visible && !reduce.matches && !isMotionPaused();
    const sync = () => sceneRef.current?.setAnimate(wantsMotion());
    const relayout = () => sceneRef.current?.layout(measure(hero, stage));

    const onMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      sceneRef.current?.pointer(e.clientX - r.left, e.clientY - r.top);
    };
    const onLeave = () => sceneRef.current?.pointer(null);

    const resize = new ResizeObserver(relayout);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    (async () => {
      try {
        const [THREE, { createParticleScene }] = await Promise.all([import("three"), import("./particles/scene")]);
        if (cancelled) return;
        const scene = await createParticleScene(
          THREE,
          canvas,
          PARTICLE_WORDS.map((w) => w.shape),
          {
            count: window.innerWidth < SMALL_SCREEN ? COUNT_SMALL : COUNT_LARGE,
            layout: measure(hero, stage),
            animate: wantsMotion(),
            onWord: handleWord,
            onReady: handleReady,
          },
        );
        if (cancelled) {
          scene.dispose();
          return;
        }
        sceneRef.current = scene;
        resize.observe(hero);
        io.observe(hero);
        reduce.addEventListener("change", sync);
        window.addEventListener(MOTION_EVENT, sync);
        if (finePointer) {
          hero.addEventListener("pointermove", onMove);
          hero.addEventListener("pointerleave", onLeave);
        }
      } catch {
        // No WebGL (or it was lost): the static gold mark stays, which is the designed fallback.
        canvas.dataset.state = "unsupported";
      }
    })();

    return () => {
      cancelled = true;
      resize.disconnect();
      io.disconnect();
      reduce.removeEventListener("change", sync);
      window.removeEventListener(MOTION_EVENT, sync);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [heroRef, stageRef]);

  useEffect(() => {
    sceneRef.current?.focus(focusText);
  }, [focusText]);

  return <canvas ref={canvasRef} className={styles.particles} aria-hidden="true" />;
}
