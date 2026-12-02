"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ITEMS, findItem } from "@/content/items";
import { buildQuestion, type ReviewQuestion } from "@/lib/review";
import { DAY_MS, dueItemIds, nextDueAt, type Outcome } from "@/lib/srs";
import { useNow } from "@/hooks/useNow";
import { useProgressHydrated } from "@/hooks/useProgressHydration";
import { useProgress } from "@/stores/progress";
import type { ItemResult } from "@/stores/progressModel";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/button";
import { ReviewCard } from "./ReviewCard";
import styles from "./review.module.css";

const SESSION_SIZE = 12;

interface Session {
  questions: readonly ReviewQuestion[];
  /** Extra practice outside the schedule is never saved, so intervals stay honest. */
  counts: boolean;
}

function describeWhen(dueAt: number, now: number): string {
  const days = Math.ceil((dueAt - now) / DAY_MS);
  if (days <= 0) return "now";
  if (days === 1) return "tomorrow";
  return `in ${days} days`;
}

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

  if (!hydrated || now === null) return <div className={styles.placeholder} aria-busy="true" aria-label="Loading review" />;

  if (session && !finished) {
    const question = session.questions[index];
    return (
      <div className={styles.page}>
        <div className={styles.sessionHead}>
          <p className={styles.eyebrow}>
            {session.counts ? "Review" : "Extra practice"} · {index + 1} of {session.questions.length}
          </p>
          <button type="button" className={buttonClass("quiet", { small: true })} onClick={() => setSession(null)}>
            Stop for now
          </button>
        </div>
        <div className={styles.card} key={`${question.item.id}-${index}`}>
          <ReviewCard question={question} onDone={onDone} />
        </div>
        <div className={styles.footer}>
          <button type="button" className={buttonClass(answered ? "primary" : "dark")} onClick={advance} disabled={!answered}>
            {index < session.questions.length - 1 ? "Next" : "Finish"} <Icon name="arrow-right" size={18} />
          </button>
        </div>
      </div>
    );
  }

  if (finished && session) {
    const remembered = results.filter((r) => r.outcome === "first-try").length;
    const upcoming = nextDueAt(useProgress.getState().items);
    return (
      <div className={styles.page}>
        <section className={styles.summary}>
          <p className={styles.eyebrow}>Review complete</p>
          <h1 className={styles.title}>
            You recalled {remembered} of {results.length} without help.
          </h1>
          <p className={styles.lead}>
            {session.counts
              ? `Phrases you remembered will come back later; the others return sooner. That's how the spacing works. Next review: ${
                  upcoming ? describeWhen(upcoming, now) : "after your next lesson"
                }.`
              : "Extra practice doesn't change your review schedule. Come back when phrases are due."}
          </p>
          <div className={styles.actions}>
            <Link href="/learn" className={buttonClass("primary")}>
              Back to your path
            </Link>
            <Link href="/progress" className={buttonClass("ghost")}>
              See what you can do
            </Link>
          </div>
        </section>
      </div>
    );
  }

  if (learned.length === 0) {
    return (
      <div className={styles.page}>
        <section className={styles.summary}>
          <p className={styles.eyebrow}>Review</p>
          <h1 className={styles.title}>Nothing to review yet</h1>
          <p className={styles.lead}>
            After each lesson, its phrases come back here: tomorrow, then a few days later, then a week later. Each time
            you&rsquo;ll meet them in a different form.
          </p>
          <Link href="/learn" className={buttonClass("primary")}>
            Start your first lesson <Icon name="arrow-right" size={18} />
          </Link>
        </section>
      </div>
    );
  }

  const upcoming = nextDueAt(items);
  return (
    <div className={styles.page}>
      <section className={styles.summary}>
        <p className={styles.eyebrow}>Review</p>
        {due.length > 0 ? (
          <>
            <h1 className={styles.title}>
              {due.length} {due.length === 1 ? "phrase is" : "phrases are"} ready
            </h1>
            <p className={styles.lead}>
              About {Math.max(2, Math.ceil(Math.min(due.length, SESSION_SIZE) / 2))} minutes. Try to recall each one before you
              look. A little effort is what makes it stick.
            </p>
            <button type="button" className={buttonClass("primary")} onClick={() => start(due, true)}>
              Start review <Icon name="arrow-right" size={18} />
            </button>
          </>
        ) : (
          <>
            <h1 className={styles.title}>You&rsquo;re all caught up</h1>
            <p className={styles.lead}>
              Next review: {upcoming ? describeWhen(upcoming, now) : "soon"}. Spacing reviews out is what moves phrases into
              long-term memory, so waiting is part of the method.
            </p>
            <div className={styles.actions}>
              <Link href="/learn" className={buttonClass("primary")}>
                Continue your path
              </Link>
              <button type="button" className={buttonClass("ghost")} onClick={() => start([...learned].reverse(), false)}>
                Practise anyway
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
