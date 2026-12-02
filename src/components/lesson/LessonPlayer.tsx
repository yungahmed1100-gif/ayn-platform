"use client";

import Link from "next/link";
import { useCallback, useMemo, useRef, useState } from "react";
import type { Lesson } from "@/content/schema";
import { VARIETY_LABEL } from "@/content/schema";
import { isReadingStep, stageOf, toItemResults } from "@/lib/lessonResults";
import { useProgress } from "@/stores/progress";
import { useReadingPrefs } from "@/stores/readingPrefs";
import type { ExerciseResult } from "@/components/exercises/types";
import { RolePlay } from "@/components/exercises/RolePlay";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/button";
import { ClarifyStep } from "./ClarifyStep";
import { ExerciseRenderer } from "./ExerciseRenderer";
import { LetterForms } from "./LetterForms";
import { NoticeStep } from "./NoticeStep";
import { OutcomeIntro } from "./OutcomeIntro";
import { TutorSlot } from "./TutorSlot";
import { WrapUp } from "./WrapUp";
import styles from "./lesson.module.css";

interface LessonPlayerProps {
  lesson: Lesson;
  capabilityText: string;
  next: { title: string; href: string } | null;
}

type Phase = { kind: "intro" } | { kind: "step"; index: number } | { kind: "wrap"; completedAt: number };

/**
 * Runs the lesson architecture from agent.md §5:
 * outcome → notice → clarify → practice → retrieval → task → feedback → exit check.
 */
export function LessonPlayer({ lesson, capabilityText, next }: LessonPlayerProps) {
  const [phase, setPhase] = useState<Phase>({ kind: "intro" });
  const [results, setResults] = useState<readonly (ExerciseResult | null)[]>(() => lesson.steps.map(() => null));
  const finishLesson = useProgress((state) => state.finishLesson);
  const harakat = useReadingPrefs((state) => state.harakat);
  const toggleHarakat = useReadingPrefs((state) => state.toggleHarakat);
  const stepTop = useRef<HTMLDivElement>(null);

  const total = lesson.steps.length;
  const index = phase.kind === "step" ? phase.index : phase.kind === "wrap" ? total : -1;
  const step = phase.kind === "step" ? lesson.steps[phase.index] : null;
  const stepDone = step ? isReadingStep(step) || results[phase.kind === "step" ? phase.index : 0] !== null : false;

  const focusTop = () => {
    window.requestAnimationFrame(() => {
      stepTop.current?.focus({ preventScroll: true });
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  };

  const record = useCallback(
    (at: number) => (result: ExerciseResult) => {
      setResults((prev) => prev.map((r, i) => (i === at ? result : r)));
    },
    [],
  );

  const goNext = () => {
    if (phase.kind === "intro") {
      setPhase({ kind: "step", index: 0 });
    } else if (phase.kind === "step" && phase.index < total - 1) {
      setPhase({ kind: "step", index: phase.index + 1 });
    } else if (phase.kind === "step") {
      const completedAt = Date.now();
      const done = results.filter((r): r is ExerciseResult => r !== null);
      finishLesson(`${lesson.unitSlug}/${lesson.slug}`, lesson.capabilityId, toItemResults(lesson, done), completedAt);
      setPhase({ kind: "wrap", completedAt });
    }
    focusTop();
  };

  const restart = () => {
    setResults(lesson.steps.map(() => null));
    setPhase({ kind: "intro" });
    focusTop();
  };

  const itemResults = useMemo(
    () => toItemResults(lesson, results.filter((r): r is ExerciseResult => r !== null)),
    [lesson, results],
  );

  return (
    <div className={styles.player}>
      <div className={styles.toolbar}>
        <Link href="/learn" className={styles.exit}>
          <Icon name="arrow-left" size={18} /> Your path
        </Link>
        <p className={styles.toolbarTitle}>{lesson.title}</p>
        <button type="button" className={styles.toggle} aria-pressed={harakat} onClick={toggleHarakat}>
          Vowel marks: {harakat ? "on" : "off"}
        </button>
      </div>

      <div className={styles.rail}>
        <div
          className={styles.railTrack}
          role="progressbar"
          aria-label="Lesson progress"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={Math.max(0, index)}
          aria-valuetext={phase.kind === "intro" ? "Not started" : phase.kind === "wrap" ? "Complete" : `Step ${index + 1} of ${total}`}
        >
          {lesson.steps.map((s, i) => (
            <span
              key={i}
              className={[styles.railSegment, i < index && styles.railDone, i === index && styles.railCurrent]
                .filter(Boolean)
                .join(" ")}
            />
          ))}
        </div>
        <p className={styles.railLabel}>
          {step ? (
            <>
              <span className={styles.stage}>{stageOf(step)}</span> · Step {index + 1} of {total}
            </>
          ) : phase.kind === "intro" ? (
            <>
              {VARIETY_LABEL[lesson.variety]} · about {lesson.minutes} minutes
            </>
          ) : (
            "Lesson complete"
          )}
        </p>
      </div>

      <div ref={stepTop} tabIndex={-1} className={styles.stepFocus} aria-live="off">
        {phase.kind === "intro" ? <OutcomeIntro lesson={lesson} /> : null}

        {step && phase.kind === "step" ? (
          <div key={phase.index} className={styles.reveal}>
            {step.kind === "notice" ? <NoticeStep step={step} onComplete={record(phase.index)} /> : null}
            {step.kind === "clarify" ? <ClarifyStep step={step} /> : null}
            {step.kind === "letters" ? <LetterForms title={step.title} intro={step.intro} letters={step.letters} /> : null}
            {step.kind === "exercise" ? (
              <div className={styles.panel}>
                {step.stage === "retrieval" ? <p className={styles.eyebrow}>From memory. Try before you look back</p> : null}
                {step.stage === "task" ? <p className={styles.eyebrow}>Real-world task</p> : null}
                <ExerciseRenderer exercise={step.exercise} onComplete={record(phase.index)} />
              </div>
            ) : null}
            {step.kind === "roleplay" ? (
              <div className={styles.panel}>
                <RolePlay roleplay={step.roleplay} onComplete={record(phase.index)} />
              </div>
            ) : null}
          </div>
        ) : null}

        {phase.kind === "wrap" ? (
          <WrapUp lesson={lesson} capabilityText={capabilityText} results={itemResults} next={next} onRestart={restart} />
        ) : null}
      </div>

      {phase.kind !== "wrap" ? (
        <div className={styles.footer}>
          <button
            type="button"
            className={buttonClass(phase.kind === "intro" || stepDone ? "primary" : "dark")}
            onClick={goNext}
            disabled={phase.kind === "step" && !stepDone}
          >
            {phase.kind === "intro" ? "Start" : index === total - 1 ? "Finish lesson" : "Continue"}
            <Icon name="arrow-right" size={18} />
          </button>
          {phase.kind === "step" && !stepDone ? (
            <p className={styles.footerHint}>Have a go first. Every attempt helps, and there&rsquo;s no penalty for mistakes.</p>
          ) : null}
        </div>
      ) : null}

      <TutorSlot lesson={lesson} step={step} />
    </div>
  );
}
