"use client";

import { useRef, useState, type PointerEvent } from "react";
import type { Exercise } from "@/content/schema";
import { UI } from "@/lib/uiText";
import { RichText } from "@/components/arabic/RichText";
import { Bi } from "@/components/ui/Bi";
import { ExerciseShell } from "./ExerciseShell";
import { Feedback, LiveRegion } from "./Feedback";
import type { ExerciseProps } from "./types";
import styles from "./exercises.module.css";

type Trace = Extract<Exercise, { type: "trace" }>;
type Point = readonly [number, number];
const SIZE = 320;

function toPath(points: readonly Point[]): string {
  return points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
}

/** Trace over a guide glyph, then compare. Checked by the learner. */
export function TraceLetter({ exercise, onComplete }: ExerciseProps<Trace>) {
  const svg = useRef<SVGSVGElement>(null);
  const [strokes, setStrokes] = useState<readonly (readonly Point[])[]>([]);
  const [drawing, setDrawing] = useState(false);
  const [done, setDone] = useState(false);

  const point = (event: PointerEvent<SVGSVGElement>): Point => {
    const rect = svg.current!.getBoundingClientRect();
    return [((event.clientX - rect.left) / rect.width) * SIZE, ((event.clientY - rect.top) / rect.height) * SIZE];
  };

  const finish = () => {
    setDone(true);
    onComplete({ outcome: "first-try", itemIds: [] });
  };

  return (
    <ExerciseShell prompt={<RichText text={exercise.prompt} />}>
      <svg
        ref={svg}
        className={styles.trace}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        role="img"
        aria-label={`Tracing area for ${exercise.name}`}
        onPointerDown={(e) => {
          if (done) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setDrawing(true);
          setStrokes((prev) => [...prev, [point(e)]]);
        }}
        onPointerMove={(e) => {
          if (!drawing || done) return;
          const p = point(e);
          setStrokes((prev) => [...prev.slice(0, -1), [...prev[prev.length - 1], p]]);
        }}
        onPointerUp={() => setDrawing(false)}
        onPointerCancel={() => setDrawing(false)}
      >
        <text x={SIZE / 2} y={SIZE * 0.62} textAnchor="middle" lang="ar" className={styles.traceGuide}>
          {exercise.letter}
        </text>
        {strokes.map((stroke, i) => (
          <path key={i} d={toPath(stroke)} className={styles.traceStroke} />
        ))}
      </svg>
      {!done ? (
        <p className={styles.actions}>
          <button type="button" data-variant="primary" onClick={finish} disabled={strokes.length === 0}>
            <Bi t={UI.done} layout="inline" />
          </button>
          <button type="button" onClick={() => setStrokes([])} disabled={strokes.length === 0}>
            <Bi t={UI.clear} layout="inline" />
          </button>
          <button type="button" onClick={finish}>
            <Bi t={UI.paper} layout="inline" />
          </button>
        </p>
      ) : null}
      <LiveRegion>
        {done ? (
          <Feedback tone="success" title={UI.gotIt}>
            <p>
              <Bi t={{ ar: "قارن الشكل والنقاط بالنموذج.", en: "Compare the shape and the dots with the guide." }} />
            </p>
          </Feedback>
        ) : null}
      </LiveRegion>
    </ExerciseShell>
  );
}
