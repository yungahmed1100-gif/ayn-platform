import type { Lesson } from "@/content/schema";
import { VARIETY_LABEL } from "@/content/schema";
import { Bi } from "@/components/ui/Bi";
import styles from "./lesson.module.css";

/** Stage A: one observable goal. */
export function OutcomeIntro({ lesson }: { lesson: Lesson }) {
  return (
    <section className={styles.section}>
      <h1 className={styles.title}>
        <Bi t={{ ar: lesson.titleAr, en: lesson.title }} />
      </h1>
      <p lang="en" className={styles.lead}>
        Goal: {lesson.outcome}
      </p>
      <p lang="en" className="muted">
        {VARIETY_LABEL[lesson.variety]} · ~{lesson.minutes} min
      </p>
    </section>
  );
}
