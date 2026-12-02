"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { UNITS, lessonHref, lessonsInUnit } from "@/content";
import { DAY_MS, dueItemIds } from "@/lib/srs";
import { useNow } from "@/hooks/useNow";
import { useProgress } from "@/stores/progress";
import type { Profile } from "@/stores/progressModel";
import { AynMark } from "@/components/brand/AynMark";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/button";
import { goalLine, lessonKey, nextUp, profileNotes } from "./pathModel";
import styles from "./learn.module.css";

const WELCOME_BACK_AFTER_MS = 3 * DAY_MS;

interface PathViewProps {
  profile: Profile;
  onEdit: () => void;
}

export function PathView({ profile, onEdit }: PathViewProps) {
  const lessons = useProgress((state) => state.lessons);
  const items = useProgress((state) => state.items);
  const capabilities = useProgress((state) => state.capabilities);
  const markVisit = useProgress((state) => state.markVisit);
  const now = useNow();
  // The previous visit, captured on arrival before this visit is recorded.
  const [previousVisit] = useState(() => useProgress.getState().lastVisitAt);
  const welcomeBack = now !== null && previousVisit !== null && now - previousVisit > WELCOME_BACK_AFTER_MS;

  useEffect(() => {
    if (now !== null) markVisit(now);
  }, [now, markVisit]);

  const next = nextUp(lessons);
  const due = now === null ? 0 : dueItemIds(items, now).length;
  const started = Object.keys(lessons).length > 0;
  const notes = profileNotes(profile);

  return (
    <div className={styles.page}>
      <header className={styles.pathHeader}>
        <div>
          <p className={styles.eyebrow}>Your path</p>
          <h1 className={styles.pathTitle}>{started ? "Welcome back." : "Your path is ready."}</h1>
          <p className={styles.lead}>{goalLine(profile)}</p>
        </div>
        <button type="button" className={buttonClass("quiet", { small: true })} onClick={onEdit}>
          Change my answers
        </button>
      </header>

      {welcomeBack ? (
        <p className={styles.welcome} role="status">
          <Icon name="spark" size={18} /> Good to see you again. A short review is a gentle way back in. There&rsquo;s no need to start over.
        </p>
      ) : null}

      <div className={styles.nowGrid}>
        <article className={`${styles.nowCard} ${styles.nowPrimary}`}>
          <AynMark variant="gold" height={120} className={styles.nowMark} />
          <p className={styles.eyebrowLight}>{next ? (started ? "Continue" : "Start here") : "Unit 1 complete"}</p>
          <h2 className={styles.nowTitle}>{next ? next.title : "You've finished every available lesson"}</h2>
          <p className={styles.nowText}>
            {next ? `You can ${next.outcome.charAt(0).toLowerCase()}${next.outcome.slice(1)}` : "New units are on the way. Keep your phrases fresh with review."}
          </p>
          <Link href={next ? lessonHref(next) : "/review"} className={buttonClass("primary")}>
            {next ? (started ? "Continue lesson" : "Start lesson 1") : "Review"} <Icon name="arrow-right" size={18} />
          </Link>
        </article>
        <article className={styles.nowCard}>
          <p className={styles.eyebrow}>Review</p>
          <h2 className={styles.nowTitleDark}>
            {due > 0 ? `${due} ${due === 1 ? "phrase is" : "phrases are"} ready for review` : "Nothing due right now"}
          </h2>
          <p className={styles.muted}>
            {due > 0
              ? "Recalling something just as you start to forget it is what makes it stick."
              : started
                ? "Your next review opens tomorrow. Come back then for a five-minute check."
                : "Phrases from your lessons come back here, spaced out over days and weeks."}
          </p>
          {due > 0 ? (
            <Link href="/review" className={buttonClass("dark", { small: true })}>
              Start review
            </Link>
          ) : null}
        </article>
      </div>

      {notes.length > 0 ? (
        <ul className={styles.notes} role="list">
          {notes.map((note) => (
            <li key={note}>
              <Icon name="info" size={18} /> {note}
            </li>
          ))}
        </ul>
      ) : null}

      <section aria-labelledby="units-title" className={styles.units}>
        <h2 id="units-title" className={styles.sectionTitle}>
          From first words to real conversations
        </h2>
        <ol className={styles.unitList} role="list">
          {UNITS.map((unit, unitIndex) => (
            <li key={unit.slug} className={[styles.unit, !unit.available && styles.unitLocked].filter(Boolean).join(" ")}>
              <div className={styles.unitMeta}>
                <span className={styles.unitNumber}>{String(unitIndex + 1).padStart(2, "0")}</span>
                <span className={styles.level}>{unit.level}</span>
              </div>
              <div className={styles.unitBody}>
                <h3 className={styles.unitTitle}>
                  {unit.title}
                  {!unit.available ? (
                    <span className={styles.soon}>
                      <Icon name="lock" size={14} /> In development
                    </span>
                  ) : null}
                </h3>
                <p className={styles.muted}>{unit.summary}</p>

                {unit.available ? (
                  <ol className={styles.lessonList} role="list">
                    {lessonsInUnit(unit).map((lesson, i) => {
                      const done = lessonKey(lesson) in lessons;
                      const isNext = next?.slug === lesson.slug;
                      return (
                        <li key={lesson.slug}>
                          <Link href={lessonHref(lesson)} className={[styles.lessonRow, isNext && styles.lessonNext].filter(Boolean).join(" ")}>
                            <span className={styles.lessonIndex} aria-hidden="true">
                              {done ? <Icon name="check" size={16} /> : i + 1}
                            </span>
                            <span className={styles.lessonText}>
                              <span className={styles.lessonTitle}>{lesson.title}</span>
                              <span className={styles.lessonMeta}>
                                {done ? "Done · practise again any time" : isNext ? `Up next · ~${lesson.minutes} min` : `~${lesson.minutes} min`}
                              </span>
                            </span>
                            <Icon name="arrow-right" size={18} />
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                ) : null}

                <ul className={styles.capList} role="list" aria-label={`What you'll be able to do after ${unit.title}`}>
                  {unit.capabilities.map((capability) => {
                    const unlocked = capability.id in capabilities;
                    return (
                      <li key={capability.id} className={unlocked ? styles.capOn : undefined}>
                        <Icon name={unlocked ? "check" : "spark"} size={16} />
                        <span>
                          {capability.text}
                          {unlocked ? <span className="visually-hidden"> (achieved)</span> : null}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
