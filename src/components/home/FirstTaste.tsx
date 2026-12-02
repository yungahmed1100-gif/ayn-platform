"use client";

import Link from "next/link";
import { useState } from "react";
import { ListenChoose } from "@/components/exercises/ListenChoose";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/button";
import styles from "./home.module.css";

/** A real, 20-second piece of a lesson, right on the page. */
export function FirstTaste() {
  const [done, setDone] = useState(false);
  return (
    <section className={`${styles.section} ${styles.tasteSection}`} aria-labelledby="taste-heading">
      <div className={styles.tasteGrid}>
        <div className={styles.tasteIntro}>
          <p className={styles.sectionNumber}>02</p>
          <p className={styles.kickerDark}>Your first useful outcome</p>
          <h2 id="taste-heading" className={styles.sectionTitle}>
            Try it now. It takes twenty seconds.
          </h2>
          <p className={styles.sectionLead}>
            Hear a word you can use today, anywhere Arabic is spoken. Listen as often as you like, then choose what it means.
          </p>
          {done ? (
            <div className={styles.tasteNext}>
              <p>
                That&rsquo;s the loop: hear it, try it, get feedback. Lesson 1 builds on this to the point where you can greet
                someone and reply naturally.
              </p>
              <Link href="/learn" className={buttonClass("primary")}>
                Continue with lesson 1 <Icon name="arrow-right" size={18} />
              </Link>
            </div>
          ) : null}
        </div>
        <div className={styles.tasteCard}>
          <ListenChoose
            exercise={{
              type: "listen-choose",
              prompt: "Listen. What does it mean?",
              itemId: "marhaban",
              options: ["Hello", "Thank you", "Goodbye"],
              answer: 0,
              hint: "It's what you might say walking into a shop.",
            }}
            onComplete={() => setDone(true)}
          />
        </div>
      </div>
    </section>
  );
}
