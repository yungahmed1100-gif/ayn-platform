"use client";

import type { Step } from "@/content/schema";
import { getItem } from "@/content/items";
import { ArabicText } from "@/components/arabic/ArabicText";
import { RichText } from "@/components/arabic/RichText";
import { Icon } from "@/components/ui/Icon";
import styles from "./lesson.module.css";

type Clarify = Extract<Step, { kind: "clarify" }>;

/** Short, pattern-first explanation after the learner has already met the language. */
export function ClarifyStep({ step }: { step: Clarify }) {
  return (
    <section className={styles.panel}>
      <h2 className={styles.stepTitle}>{step.title}</h2>
      <div className={styles.prose}>
        {step.body.map((paragraph, i) => (
          <p key={i}>
            <RichText text={paragraph} />
          </p>
        ))}
      </div>
      {step.pattern ? (
        <figure className={styles.pattern}>
          <p lang="ar" dir="rtl" className={styles.patternArabic}>
            {step.pattern.ar}
          </p>
          <figcaption>{step.pattern.gloss}</figcaption>
        </figure>
      ) : null}
      {step.itemIds.length > 0 ? (
        <ul className={styles.itemList} role="list">
          {step.itemIds.map((id) => {
            const item = getItem(id);
            return (
              <li key={id} className={styles.itemCard}>
                <ArabicText ar={item.ar} translit={item.translit} meaning={item.meaning} itemId={id} />
                {item.note ? <p className={styles.itemNote}>{item.note}</p> : null}
              </li>
            );
          })}
        </ul>
      ) : null}
      {step.culture ? (
        <aside className={styles.culture}>
          <Icon name="info" size={20} />
          <p>{step.culture}</p>
        </aside>
      ) : null}
    </section>
  );
}
