import { UNITS } from "@/content";
import styles from "./home.module.css";

const LEVELS = ["Foundations", "A1", "A2", "B1"] as const;
const LEVEL_NOTE: Record<(typeof LEVELS)[number], string> = {
  Foundations: "First conversations and the whole alphabet",
  A1: "Everyday exchanges and getting around",
  A2: "Plans, the past and reading the city",
  B1: "Opinions, stories and a dialect of your choice",
};

export function PathPreview() {
  return (
    <section className={styles.section} aria-labelledby="path-heading">
      <div className={styles.sectionHead}>
        <p className={styles.sectionNumber}>03</p>
        <div>
          <p className={styles.kickerDark}>The learning path</p>
          <h2 id="path-heading" className={styles.sectionTitle}>
            Progress you can describe, not just count.
          </h2>
        </div>
        <p className={styles.sectionLead}>
          From beginner to intermediate, each stage ends in things you can do. Go at your own pace: miss a day and you simply
          pick up where you left off.
        </p>
      </div>
      <ol className={styles.levels} role="list">
        {LEVELS.map((level) => {
          const capabilities = UNITS.filter((u) => u.level === level).flatMap((u) => u.capabilities);
          return (
            <li key={level} className={styles.levelCol}>
              <p className={styles.levelName}>{level}</p>
              <p className={styles.levelNote}>{LEVEL_NOTE[level]}</p>
              <ul className={styles.levelCaps} role="list">
                {capabilities.slice(0, 3).map((c) => (
                  <li key={c.id}>{c.text}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
