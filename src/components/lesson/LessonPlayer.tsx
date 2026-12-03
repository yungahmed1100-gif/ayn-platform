"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import type { Lesson } from "@/content/schema";
import { isReadingStep, stageOf, toItemResults } from "@/lib/lessonResults";
import { UI } from "@/lib/uiText";
import { useProgress } from "@/stores/progress";
import { useReadingPrefs } from "@/stores/readingPrefs";
import type { ExerciseResult } from "@/components/exercises/types";
import { RolePlay } from "@/components/exercises/RolePlay";
import { Bi } from "@/components/ui/Bi";
import { ClarifyStep } from "./ClarifyStep";
import { ExerciseRenderer } from "./ExerciseRenderer";
import { LetterForms } from "./LetterForms";
import { NoticeStep } from "./NoticeStep";
import { OutcomeIntro } from "./OutcomeIntro";
import { TutorSlot } from "./TutorSlot";
import { WrapUp, type NextLesson } from "./WrapUp";
import layout from "@/styles/layout.module.css";
import styles from "./lesson.module.css";

interface LessonPlayerProps {
  lesson: Lesson;
  capabilityText: string;
  next: NextLesson | null;
}

type Phase = { kind: "intro" } | { kind: "step"; index: number } | { kind: "wrap" };

/** outcome → notice → clarify → practise → recall → task → feedback → exit check (agent.md §5). */
export function LessonPlayer({ lesson, capabilityText, next }: LessonPlayerProps) {
  const [phase, setPhase] = useState<Phase>({ kind: "intro" });
  const [results, setResults] = useState<readonly (ExerciseResult | null)[]>(() => lesson.steps.map(() => null));
  const finishLesson = useProgress((state) => state.finishLesson);
  const harakat = useReadingPrefs((state) => state.harakat);
  const toggleHarakat = useReadingPrefs((state) => state.toggleHarakat);
  const top = useRef<HTMLDivElement>(null);

  const total = lesson.steps.length;
  const index = phase.kind === "step" ? phase.index : phase.kind === "wrap" ? total : 0;
  const step = phase.kind === "step" ? lesson.steps[phase.index] : null;
  const stepDone = step !== null && (isReadingStep(step) || results[index] !== null);

  const completed = useMemo(() => results.filter((r): r is ExerciseResult => r !== null), [results]);
  const itemResults = useMemo(() => toItemResults(lesson, completed), [lesson, completed]);

  const toTop = () =>
    window.requestAnimationFrame(() => {
      top.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    });

  const record = (at: number) => (result: ExerciseResult) =>
    setResults((prev) => prev.map((r, i) => (i === at ? result : r)));

  const goNext = () => {
    if (phase.kind === "intro") setPhase({ kind: "step", index: 0 });
    else if (phase.kind === "step" && phase.index < total - 1) setPhase({ kind: "step", index: phase.index + 1 });
    else if (phase.kind === "step") {
      finishLesson(`${lesson.unitSlug}/${lesson.slug}`, lesson.capabilityId, itemResults, Date.now());
      setPhase({ kind: "wrap" });
    }
    toTop();
  };

  const restart = () => {
    setResults(lesson.steps.map(() => null));
    setPhase({ kind: "intro" });
    toTop();
  };

  const stage = step ? stageOf(step) : null;

  return (
    <div className={styles.player}>
      <p className={styles.toolbar}>
        <Link href="/learn" data-variant="secondary">
          <Bi t={UI.yourPath} layout="inline" />
        </Link>
        <label>
          <input type="checkbox" checked={harakat} onChange={toggleHarakat} /> <Bi t={UI.vowelMarks} layout="inline" />
        </label>
      </p>
      <p className={styles.rail}>
        <label htmlFor="lesson-progress">
          {stage ? <Bi t={STAGE_LABEL[stage]} layout="inline" /> : <span lang="en">{lesson.title}</span>}{" "}
          <span lang="en" className="muted">
            {phase.kind === "step" ? `${index + 1}/${total}` : phase.kind === "wrap" ? "✓" : `~${lesson.minutes} min`}
          </span>
        </label>
        <progress id="lesson-progress" max={total} value={index} />
      </p>

      <div ref={top} tabIndex={-1} className={`${layout.card} ${styles.stage}`}>
        {phase.kind === "intro" ? <OutcomeIntro lesson={lesson} /> : null}
        {step && phase.kind === "step" ? (
          <div key={phase.index} className={styles.step}>
            {step.kind === "notice" ? <NoticeStep step={step} onComplete={record(phase.index)} /> : null}
            {step.kind === "clarify" ? <ClarifyStep step={step} /> : null}
            {step.kind === "letters" ? <LetterForms title={step.title} letters={step.letters} /> : null}
            {step.kind === "exercise" ? (
              <ExerciseRenderer exercise={step.exercise} onComplete={record(phase.index)} />
            ) : null}
            {step.kind === "roleplay" ? <RolePlay roleplay={step.roleplay} onComplete={record(phase.index)} /> : null}
          </div>
        ) : null}
        {phase.kind === "wrap" ? (
          <WrapUp capabilityText={capabilityText} results={itemResults} next={next} onRestart={restart} />
        ) : null}
      </div>

      {phase.kind !== "wrap" ? (
        <p className={layout.stickyBar}>
          <button type="button" data-variant="primary" onClick={goNext} disabled={phase.kind === "step" && !stepDone}>
            <Bi
              t={phase.kind === "intro" ? UI.start : index === total - 1 ? UI.finishLesson : UI.continue}
              layout="inline"
            />
          </button>
        </p>
      ) : null}
      <TutorSlot lesson={lesson} step={step} />
    </div>
  );
}

const STAGE_LABEL = {
  Notice: UI.notice,
  Understand: UI.understand,
  "Try it": UI.tryIt,
  Recall: UI.recall,
  "Use it": UI.useIt,
} as const;
