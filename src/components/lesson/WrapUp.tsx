"use client";

import Link from "next/link";
import { getItem } from "@/content/items";
import { itemsToRevisit } from "@/lib/lessonResults";
import { UI } from "@/lib/uiText";
import { nextReviewLabel } from "@/lib/when";
import type { ItemResult } from "@/stores/progressModel";
import { ArabicText } from "@/components/arabic/ArabicText";
import { AynMark } from "@/components/brand/AynMark";
import { Bi } from "@/components/ui/Bi";
import styles from "./lesson.module.css";

export interface NextLesson {
  title: string;
  titleAr: string;
  href: string;
}

/** Every item met in a lesson is first due one day later (srs box 1). */
const TOMORROW = nextReviewLabel(null, 0, { ar: "غدًا", en: "tomorrow" });

interface WrapUpProps {
  capabilityText: string;
  results: readonly ItemResult[];
  next: NextLesson | null;
  onRestart: () => void;
}

/** Feedback and exit check: the new capability, one thing to revisit, the next step. */
export function WrapUp({ capabilityText, results, next, onRestart }: WrapUpProps) {
  const revisit = itemsToRevisit(results).slice(0, 3);
  return (
    <section className={styles.section}>
      <div className={styles.pulse} aria-hidden="true">
        <AynMark variant="ink" height={64} />
      </div>
      <h1 className={styles.title}>
        <Bi t={{ ar: "أحسنت!", en: capabilityText.replace(/^Can /, "You can ") }} />
      </h1>
      {revisit.length > 0 ? (
        <>
          <h2>
            <Bi t={{ ar: "راجِع", en: "Worth another look" }} layout="inline" />
          </h2>
          <ul className={styles.items}>
            {revisit.map((id) => {
              const item = getItem(id);
              return (
                <li key={id}>
                  <ArabicText ar={item.ar} translit={item.translit} meaning={item.meaning} itemId={id} />
                </li>
              );
            })}
          </ul>
        </>
      ) : null}
      <p className="muted">
        <Bi t={TOMORROW} />
      </p>
      <p className={styles.actions}>
        {next ? (
          <Link href={next.href} data-variant="primary">
            <Bi t={{ ar: `${UI.next.ar}: ${next.titleAr}`, en: `${UI.next.en}: ${next.title}` }} />
          </Link>
        ) : (
          <Link href="/review" data-variant="primary">
            <Bi t={UI.review} layout="inline" />
          </Link>
        )}
        <Link href="/learn" data-variant="secondary">
          <Bi t={UI.yourPath} layout="inline" />
        </Link>
        <button type="button" onClick={onRestart}>
          <Bi t={UI.practiseAgain} layout="inline" />
        </button>
      </p>
    </section>
  );
}
