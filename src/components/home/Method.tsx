import { Icon, type IconName } from "@/components/ui/Icon";
import styles from "./home.module.css";

const SKILLS: ReadonlyArray<{ icon: IconName; title: string; text: string }> = [
  { icon: "ear", title: "Understand", text: "Every lesson starts with real Arabic: a short dialogue, a sign, a voice. Meaning comes first." },
  { icon: "speech", title: "Speak", text: "Say it out loud, record yourself and compare. Your judgement, never a robotic score." },
  { icon: "eye", title: "Read", text: "The script from day one, through real words. Pronunciation support fades as you grow." },
  { icon: "pen", title: "Write", text: "Trace letters and type with an on-screen Arabic keyboard. No special setup needed." },
  { icon: "loop", title: "Remember", text: "Phrases come back after a day, then days, then weeks, each time in a new form." },
];

export function Method() {
  return (
    <section id="method" className={styles.section} aria-labelledby="method-heading">
      <div className={styles.sectionHead}>
        <p className={styles.sectionNumber}>01</p>
        <div>
          <p className={styles.kickerDark}>How it works</p>
          <h2 id="method-heading" className={styles.sectionTitle}>
            Notice. Understand. Try. Remember. Use.
          </h2>
        </div>
        <p className={styles.sectionLead}>
          Each lesson is one small, useful outcome. You meet the language, try it with as much help as you need, get one
          clear correction, and finish by using it in a realistic moment.
        </p>
      </div>
      <ol className={styles.skills} role="list">
        {SKILLS.map((skill, i) => (
          <li key={skill.title} className={styles.skill}>
            <span className={styles.skillIndex}>{String(i + 1).padStart(2, "0")}</span>
            <Icon name={skill.icon} size={26} className={styles.skillIcon} />
            <h3 className={styles.skillTitle}>{skill.title}</h3>
            <p className={styles.skillText}>{skill.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
