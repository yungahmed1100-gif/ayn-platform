"use client";

import { useRef, useState, type PointerEvent } from "react";
import type { Exercise } from "@/content/schema";
import { buttonClass } from "@/components/ui/button";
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

/** Writing practice: trace over a guide glyph, then compare. Checked by the learner. */
export function TraceLetter({ exercise, onComplete }: ExerciseProps<Trace>) {
  const svg = useRef<SVGSVGElement>(null);
  const [strokes, setStrokes] = useState<readonly (readonly Point[])[]>([]);
  const [drawing, setDrawing] = useState(false);
  const [done, setDone] = useState<"traced" | "paper" | null>(null);

  const point = (event: PointerEvent<SVGSVGElement>): Point => {
    const rect = svg.current!.getBoundingClientRect();
    return [((event.clientX - rect.left) / rect.width) * SIZE, ((event.clientY - rect.top) / rect.height) * SIZE];
  };

  const down = (event: PointerEvent<SVGSVGElement>) => {
    if (done) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrawing(true);
    setStrokes((prev) => [...prev, [point(event)]]);
  };
  const move = (event: PointerEvent<SVGSVGElement>) => {
    if (!drawing || done) return;
    const p = point(event);
    setStrokes((prev) => [...prev.slice(0, -1), [...prev[prev.length - 1], p]]);
  };
  const up = () => setDrawing(false);

  const finish = (how: "traced" | "paper") => {
    setDone(how);
    onComplete({ outcome: "first-try", itemIds: [] });
  };

  return (
    <ExerciseShell prompt={exercise.prompt} instruction={`The letter is ${exercise.name}. Follow the grey guide, then add the dot.`}>
      <div className={styles.traceWrap}>
        <svg
          ref={svg}
          className={styles.traceCanvas}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          role="img"
          aria-label={`Tracing area for the letter ${exercise.name}`}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        >
          <line x1="0" x2={SIZE} y1={SIZE * 0.62} y2={SIZE * 0.62} className={styles.traceBaseline} />
          <text x={SIZE / 2} y={SIZE * 0.62} textAnchor="middle" lang="ar" className={styles.traceGuide}>
            {exercise.letter}
          </text>
          {strokes.map((stroke, i) => (
            <path key={i} d={toPath(stroke)} className={styles.traceStroke} />
          ))}
        </svg>
      </div>
      {done === null ? (
        <div className={styles.actions}>
          <button type="button" className={buttonClass("dark", { small: true })} onClick={() => finish("traced")} disabled={strokes.length === 0}>
            Done. Compare
          </button>
          <button type="button" className={buttonClass("quiet", { small: true })} onClick={() => setStrokes([])} disabled={strokes.length === 0}>
            Clear
          </button>
          <button type="button" className={styles.textButton} onClick={() => finish("paper")}>
            I&rsquo;ll practise on paper instead
          </button>
        </div>
      ) : null}
      <LiveRegion>
        {done ? (
          <Feedback tone="success" title={done === "traced" ? "Compare your shape" : "Good plan"}>
            <p>
              Compare two things with the guide: the overall shape, and the number and position of the dots. Neat
              handwriting comes later. Recognising the shape is what matters now.
            </p>
          </Feedback>
        ) : null}
      </LiveRegion>
    </ExerciseShell>
  );
}
