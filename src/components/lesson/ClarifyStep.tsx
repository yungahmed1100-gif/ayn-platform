"use client";

import type { Step } from "@/content/schema";
import { getItem } from "@/content/items";
import { ArabicText } from "@/components/arabic/ArabicText";
import { RichText } from "@/components/arabic/RichText";
import styles from "./lesson.module.css";

type Clarify = Extract<Step, { kind: "clarify" }>;

/** One short pattern, after the learner has met the language. */
export function ClarifyStep({ step }: { step: Clarify }) {
  return (
    <section className={styles.section}>
      <h2 lang="en">{step.title}</h2>
      {step.body.map((paragraph, i) => (
        <p key={i}>
          <RichText text={paragraph} />
        </p>
      ))}
      {step.pattern ? (
        <figure className={styles.pattern}>
          <p lang="ar">{step.pattern.ar}</p>
          <figcaption lang="en">{step.pattern.gloss}</figcaption>
        </figure>
      ) : null}
      {step.itemIds.length > 0 ? (
        <ul className={styles.items}>
          {step.itemIds.map((id) => {
            const item = getItem(id);
            return (
              <li key={id}>
                <ArabicText ar={item.ar} translit={item.translit} meaning={item.meaning} itemId={id} />
              </li>
            );
          })}
        </ul>
      ) : null}
      {step.culture ? (
        <p lang="en" className="muted">
          ℹ {step.culture}
        </p>
      ) : null}
    </section>
  );
}
