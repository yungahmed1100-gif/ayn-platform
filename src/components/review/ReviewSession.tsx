"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ITEMS, findItem } from "@/content/items";
import { buildQuestion, type ReviewQuestion } from "@/lib/review";
import { dueItemIds, nextDueAt, type Outcome } from "@/lib/srs";
import { nextReviewLabel } from "@/lib/when";
import { useNow } from "@/hooks/useNow";
import { useProgressHydrated } from "@/hooks/useProgressHydration";
import { useProgress } from "@/stores/progress";
import type { ItemResult } from "@/stores/progressModel";
import { Bi } from "@/components/ui/Bi";
import { UI } from "@/lib/uiText";
import layout from "@/styles/layout.module.css";
import { ReviewCard } from "./ReviewCard";
import styles from "./review.module.css";

const SESSION_SIZE = 12;

interface Session {
  questions: readonly ReviewQuestion[];
  /** Extra practice outside the schedule is never saved, so intervals stay honest. */
  counts: boolean;
}

const AFTER_NEXT_LESSON = { ar: "بعد درسك القادم", en: "after your next lesson" };
const SOON = { ar: "قريبًا", en: "soon" };
const EXTRA_PRACTICE = { ar: "التدريب الإضافي لا يغيّر جدولك.", en: "Extra practice doesn't change your schedule." };

export function ReviewSession() {
  const hydrated = useProgressHydrated();
  const now = useNow();
  const items = useProgress((state) => state.items);
  const recordReview = useProgress((state) => state.recordReview);
  const [session, setSession] = useState<Session | null>(null);
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [results, setResults] = useState<readonly ItemResult[]>([]);
  const [finished, setFinished] = useState(false);

  const due = useMemo(() => (now === null ? [] : dueItemIds(items, now)), [items, now]);
  const learned = Object.keys(items);

  const start = (ids: readonly string[], counts: boolean) => {
    const seed = String(Date.now());
    const bank = ITEMS.filter((item) => item.id in items);
    const questions = ids
      .slice(0, SESSION_SIZE)
      .map((id) => findItem(id))
      .filter((item) => item !== undefined)
      .map((item) => buildQuestion(item, bank.length >= 3 ? bank : ITEMS, items[item.id], seed));
    if (questions.length === 0) return;
    setSession({ questions, counts });
    setIndex(0);
    setAnswered(false);
    setResults([]);
    setFinished(false);
  };

  const onDone = (outcome: Outcome) => {
    if (!session) return;
    const question = session.questions[index];
    const result: ItemResult = { itemId: question.item.id, outcome, mode: question.mode };
    setResults((prev) => [...prev, result]);
    // Save each answer immediately, so stopping early or closing the tab loses nothing.
    if (session.counts) recordReview([result], Date.now());
    setAnswered(true);
  };

  const advance = () => {
    if (!session) return;
    if (index < session.questions.length - 1) {
      setIndex(index + 1);
      setAnswered(false);
      return;
    }
    setFinished(true);
  };

  if (!hydrated || now === null) return <div className={layout.page} aria-busy="true" />;

  if (session && !finished) {
    const question = session.questions[index];
    return (
      <div className={layout.page}>
        <p className={styles.head}>
          <label htmlFor="review-progress" lang="en">
            {index + 1}/{session.questions.length}
          </label>
          <progress id="review-progress" max={session.questions.length} value={index} />
          <button type="button" onClick={() => setSession(null)}>
            <Bi t={UI.stopForNow} layout="inline" />
          </button>
        </p>
        <div key={`${question.item.id}-${index}`} className={`${layout.card} ${styles.card}`}>
          <ReviewCard question={question} onDone={onDone} />
        </div>
        <p className={layout.stickyBar}>
          <button type="button" data-variant="primary" onClick={advance} disabled={!answered}>
            <Bi t={index < session.questions.length - 1 ? UI.next : UI.finish} layout="inline" />
          </button>
        </p>
      </div>
    );
  }

  if (finished && session) {
    const remembered = results.filter((r) => r.outcome === "first-try").length;
    const upcoming = nextDueAt(useProgress.getState().items);
    return (
      <div className={layout.page}>
        <h1>
          <Bi t={{ ar: "انتهت المراجعة", en: `${remembered}/${results.length} recalled without help` }} />
        </h1>
        <p className="muted">
          <Bi t={session.counts ? nextReviewLabel(upcoming, now, AFTER_NEXT_LESSON) : EXTRA_PRACTICE} />
        </p>
        <p>
          <Link href="/learn" data-variant="secondary">
            <Bi t={UI.yourPath} layout="inline" />
          </Link>
        </p>
      </div>
    );
  }

  if (learned.length === 0) {
    return (
      <div className={layout.page}>
        <h1>
          <Bi t={{ ar: "لا شيء للمراجعة بعد", en: "Nothing to review yet" }} />
        </h1>
        <p className="muted">
          <Bi
            t={{
              ar: "عبارات دروسك تعود هنا على مدى أيام.",
              en: "Phrases from your lessons come back here, spaced over days.",
            }}
          />
        </p>
        <p>
          <Link href="/learn" data-variant="primary">
            <Bi t={UI.startLearning} layout="inline" />
          </Link>
        </p>
      </div>
    );
  }

  const upcoming = nextDueAt(items);
  return (
    <div className={layout.page}>
      {due.length > 0 ? (
        <>
          <h1>
            <Bi
              t={{
                ar: `${due.length} للمراجعة`,
                en: `${due.length} ${due.length === 1 ? "phrase is" : "phrases are"} ready`,
              }}
            />
          </h1>
          <p>
            <button type="button" data-variant="primary" onClick={() => start(due, true)}>
              <Bi t={UI.start} layout="inline" />
            </button>
          </p>
        </>
      ) : (
        <>
          <h1>
            <Bi t={{ ar: "لا شيء مستحق الآن", en: "You're all caught up" }} />
          </h1>
          <p className="muted">
            <Bi t={nextReviewLabel(upcoming, now, SOON)} />
          </p>
          <p>
            <button type="button" onClick={() => start([...learned].reverse(), false)}>
              <Bi t={UI.practiseAnyway} layout="inline" />
            </button>
          </p>
        </>
      )}
    </div>
  );
}
