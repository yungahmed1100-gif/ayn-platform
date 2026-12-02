import type { Lesson } from "@/content/schema";
import { Icon } from "@/components/ui/Icon";
import styles from "./lesson.module.css";

/** Stage A: one observable goal and why it is useful, before anything else. */
export function OutcomeIntro({ lesson }: { lesson: Lesson }) {
  return (
    <section className={`${styles.panel} ${styles.intro}`} aria-labelledby="lesson-outcome">
      <p className={styles.eyebrow}>By the end of this lesson</p>
      <h1 id="lesson-outcome" className={styles.outcome}>
        You can {lesson.outcome.charAt(0).toLowerCase() + lesson.outcome.slice(1)}
      </h1>
      <p className={styles.lead}>{lesson.why}</p>
      <ul className={styles.introList} role="list">
        <li>
          <Icon name="ear" size={20} /> Listen and notice
        </li>
        <li>
          <Icon name="eye" size={20} /> Understand one pattern
        </li>
        <li>
          <Icon name="speech" size={20} /> Try it, then recall it
        </li>
        <li>
          <Icon name="check" size={20} /> Use it in a real situation
        </li>
      </ul>
    </section>
  );
}
