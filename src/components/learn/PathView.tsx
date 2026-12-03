"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { UNITS, lessonHref, lessonsInUnit } from "@/content";
import { DAY_MS, dueItemIds } from "@/lib/srs";
import { UI } from "@/lib/uiText";
import { useNow } from "@/hooks/useNow";
import { useProgress } from "@/stores/progress";
import { Bi } from "@/components/ui/Bi";
import { lessonKey, nextUp } from "./pathModel";
import layout from "@/styles/layout.module.css";
import styles from "./learn.module.css";

const WELCOME_BACK_AFTER_MS = 3 * DAY_MS;

export function PathView({ onEdit }: { onEdit: () => void }) {
  const lessons = useProgress((state) => state.lessons);
  const items = useProgress((state) => state.items);
  const capabilities = useProgress((state) => state.capabilities);
  const markVisit = useProgress((state) => state.markVisit);
  const now = useNow();
  const [previousVisit] = useState(() => useProgress.getState().lastVisitAt);
  const welcomeBack = now !== null && previousVisit !== null && now - previousVisit > WELCOME_BACK_AFTER_MS;

  useEffect(() => {
    if (now !== null) markVisit(now);
  }, [now, markVisit]);

  const next = nextUp(lessons);
  const due = now === null ? 0 : dueItemIds(items, now).length;
  const started = Object.keys(lessons).length > 0;

  return (
    <div className={layout.page}>
      <h1 className={styles.question}>
        <Bi t={started ? { ar: "أهلًا بعودتك", en: "Welcome back" } : { ar: "مسارك جاهز", en: "Your path is ready" }} />
      </h1>
      {welcomeBack ? (
        <p role="status" lang="en">
          Good to see you. A short review is a gentle way back in.
        </p>
      ) : null}

      <p className={styles.actions}>
        {next ? (
          <Link href={lessonHref(next)} data-variant="primary">
            <Bi
              t={{
                ar: `${(started ? UI.continue : UI.start).ar}: ${next.titleAr}`,
                en: `${(started ? UI.continue : UI.start).en}: ${next.title}`,
              }}
            />
          </Link>
        ) : null}
        <Link href="/review" data-variant="secondary">
          <Bi t={{ ar: `${UI.review.ar} (${due})`, en: `${UI.review.en} (${due})` }} />
        </Link>
      </p>

      <ol className={styles.units}>
        {UNITS.map((unit) => (
          <li key={unit.slug} className={unit.available ? undefined : styles.soon}>
            <h2 className={unit.available ? undefined : "muted"}>
              <Bi t={{ ar: unit.titleAr, en: `${unit.level} · ${unit.title}${unit.available ? "" : " · soon"}` }} />
            </h2>
            {unit.available ? (
              <ol className={styles.lessons}>
                {lessonsInUnit(unit).map((lesson) => (
                  <li key={lesson.slug}>
                    <Link href={lessonHref(lesson)}>
                      <Bi t={{ ar: lesson.titleAr, en: lesson.title }} layout="inline" />
                    </Link>{" "}
                    {lessonKey(lesson) in lessons ? <span aria-label="done">✓</span> : null}
                  </li>
                ))}
              </ol>
            ) : null}
            {unit.available ? (
              <ul className={styles.caps}>
                {unit.capabilities.map((c) => (
                  <li key={c.id} lang="en" className={c.id in capabilities ? undefined : "muted"}>
                    {c.id in capabilities ? "✓ " : ""}
                    {c.text}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>

      <p>
        <button type="button" onClick={onEdit}>
          <Bi t={UI.editAnswers} layout="inline" />
        </button>
      </p>
    </div>
  );
}
