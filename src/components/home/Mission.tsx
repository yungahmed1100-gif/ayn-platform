import type { CSSProperties } from "react";
import styles from "./culture.module.css";

const LINE_AR = ["اللغة", "تُدخلك", "المكان،", "والثقافة", "تجعلك", "من", "أهله."];
/** Words set in gold once inked. */
const ACCENT = new Set([2, 6]);

/** The aim in one sentence. Each word inks in as the section scrolls past (CSS scroll timeline). */
export function Mission() {
  return (
    <section className={styles.mission} aria-labelledby="mission-heading">
      <p className={styles.eyebrow}>
        <span lang="ar">رسالتنا</span>
        <span lang="en">Our aim</span>
      </p>
      <h2 id="mission-heading" className={styles.missionText}>
        <span lang="ar">
          {LINE_AR.map((word, i) => (
            <span
              key={word}
              className={styles.missionWord}
              data-accent={ACCENT.has(i) || undefined}
              style={{ "--i": i } as CSSProperties}
            >
              {word}{" "}
            </span>
          ))}
        </span>
        <span lang="en" className={styles.missionEn}>
          Language gets you into a place. Culture makes you belong there.
        </span>
      </h2>
    </section>
  );
}
