"use client";

import Link from "next/link";
import type { Lesson } from "@/content/schema";
import { getItem } from "@/content/items";
import { itemsToRevisit } from "@/lib/lessonResults";
import type { ItemResult } from "@/stores/progressModel";
import { ArabicText } from "@/components/arabic/ArabicText";
import { AynMark } from "@/components/brand/AynMark";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/button";
import styles from "./lesson.module.css";

interface WrapUpProps {
  lesson: Lesson;
  capabilityText: string;
  results: readonly ItemResult[];
  next: { title: string; href: string } | null;
  onRestart: () => void;
}

/** Stages G and H: selective feedback, a capability statement, and the next small step. */
export function WrapUp({ lesson, capabilityText, results, next, onRestart }: WrapUpProps) {
  const revisit = itemsToRevisit(results).slice(0, 3);
  const firstTry = new Set(results.filter((r) => r.outcome === "first-try").map((r) => r.itemId)).size;

  return (
    <section className={`${styles.panel} ${styles.wrap}`} aria-labelledby="wrap-title">
      <div className={styles.pulse} aria-hidden="true">
        <AynMark variant="ink" height={72} />
      </div>
      <p className={styles.eyebrow}>New capability</p>
      <h1 id="wrap-title" className={styles.outcome}>
        {capabilityText.replace(/^Can /, "You can ")}
      </h1>

      <div className={styles.wrapGrid}>
        <div>
          <h2 className={styles.wrapHeading}>
            <Icon name="check" size={20} /> What went well
          </h2>
          <p>
            {firstTry > 0
              ? `You recalled ${firstTry === 1 ? "one phrase" : `${firstTry} phrases`} without any help, and you completed a real exchange in Arabic.`
              : "You worked through every step and completed a real exchange in Arabic. Using support is part of learning."}
          </p>
        </div>
        <div>
          <h2 className={styles.wrapHeading}>
            <Icon name="loop" size={20} /> Worth another look
          </h2>
          {revisit.length > 0 ? (
            <ul className={styles.itemList} role="list">
              {revisit.map((id) => {
                const item = getItem(id);
                return (
                  <li key={id} className={styles.itemCard}>
                    <ArabicText ar={item.ar} translit={item.translit} meaning={item.meaning} itemId={id} />
                  </li>
                );
              })}
            </ul>
          ) : (
            <p>Nothing stood out. Everything you practised will still come back once for a quick check.</p>
          )}
        </div>
      </div>

      <div className={styles.nextUp}>
        <p>
          <strong>Next review:</strong> tomorrow. A few of today&rsquo;s phrases will come back in a different form. Five
          minutes is enough.
        </p>
        <p>
          <strong>Try it today:</strong> use one phrase from &ldquo;{lesson.title}&rdquo; out loud, even just to yourself.
        </p>
      </div>

      <div className={styles.wrapActions}>
        {next ? (
          <Link href={next.href} className={buttonClass("primary")}>
            Next: {next.title} <Icon name="arrow-right" size={18} />
          </Link>
        ) : (
          <Link href="/review" className={buttonClass("primary")}>
            Go to review <Icon name="arrow-right" size={18} />
          </Link>
        )}
        <Link href="/learn" className={buttonClass("ghost")}>
          Back to your path
        </Link>
        <button type="button" className={buttonClass("quiet")} onClick={onRestart}>
          Practise this lesson again
        </button>
      </div>
    </section>
  );
}
