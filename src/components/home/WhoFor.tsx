import styles from "./home.module.css";

const LEARNERS = [
  { title: "Travellers", text: "Greet, order, ask the way, and read the signs around you, so the trip feels less like a performance." },
  { title: "Heritage learners", text: "Reconnect with a language that's already in your family, at an adult pace, without embarrassment." },
  { title: "Culture lovers", text: "Build the base that films, music, poetry and food are made of, one real phrase at a time." },
  { title: "Colleagues and neighbours", text: "Make small, warm connections with the Arabic speakers you already know." },
] as const;

export function WhoFor() {
  return (
    <section className={styles.section} aria-labelledby="who-heading">
      <div className={styles.sectionHead}>
        <p className={styles.sectionNumber}>05</p>
        <div>
          <p className={styles.kickerDark}>Who it&rsquo;s for</p>
          <h2 id="who-heading" className={styles.sectionTitle}>
            Made for adults who want Arabic to mean something.
          </h2>
        </div>
        <p className={styles.sectionLead}>
          No childish rewards, no shaming streaks. Just patient teaching that respects your time and your intelligence.
        </p>
      </div>
      <ul className={styles.who} role="list">
        {LEARNERS.map((learner, i) => (
          <li key={learner.title} className={[styles.whoCard, i === 0 && styles.whoFeature].filter(Boolean).join(" ")}>
            <h3 className={styles.whoTitle}>{learner.title}</h3>
            <p>{learner.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
