"use client";

import Link from "next/link";
import { useState } from "react";
import { UI } from "@/lib/uiText";
import { ListenChoose } from "@/components/exercises/ListenChoose";
import { Bi } from "@/components/ui/Bi";
import styles from "./home.module.css";

/** A real 20-second piece of a lesson, right on the page. */
export function FirstTaste() {
  const [done, setDone] = useState(false);
  return (
    <section className={styles.section} aria-labelledby="taste-heading">
      <h2 id="taste-heading" className={styles.sectionTitle}>
        <Bi t={{ ar: "جرّب الآن", en: "Try it now" }} />
      </h2>
      <ListenChoose
        exercise={{
          type: "listen-choose",
          prompt: "What does it mean?",
          itemId: "marhaban",
          options: ["Hello", "Thank you", "Goodbye"],
          answer: 0,
          hint: "You'd say it walking into a shop.",
        }}
        onComplete={() => setDone(true)}
      />
      {done ? (
        <p>
          <Link href="/learn" className={styles.cta}>
            <Bi t={UI.continue} layout="inline" />: <span lang="en">Lesson 1</span>
          </Link>
        </p>
      ) : null}
    </section>
  );
}
