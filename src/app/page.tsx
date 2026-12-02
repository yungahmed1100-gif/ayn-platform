import Link from "next/link";
import { UI } from "@/lib/uiText";
import { AynMark } from "@/components/brand/AynMark";
import { Bi } from "@/components/ui/Bi";
import { FirstTaste } from "@/components/home/FirstTaste";
import { Varieties } from "@/components/home/Varieties";
import styles from "@/components/home/home.module.css";

const SKILLS = [
  { ar: "استمع", en: "Listen" },
  { ar: "تكلّم", en: "Speak" },
  { ar: "اقرأ", en: "Read" },
  { ar: "اكتب", en: "Write" },
  { ar: "راجِع", en: "Review" },
] as const;

export default function HomePage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={styles.heroText}>
          <h1 id="hero-heading" className={styles.heroTitle}>
            <span lang="ar">العربية تفتح لك أبوابًا جديدة</span>
            <span lang="en" className={styles.heroEn}>
              Arabic opens new doors for you.
            </span>
          </h1>
          <p lang="en" className={styles.heroLead}>
            Short, real lessons for adult beginners.
          </p>
          <p>
            <Link href="/learn" className={styles.cta}>
              <Bi t={UI.startLearning} layout="inline" />
            </Link>
          </p>
        </div>
        <AynMark variant="gold" height={360} priority label="ع" className={styles.heroMark} />
      </section>

      <section className={styles.section} aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="visually-hidden">
          How it works
        </h2>
        <ul className={styles.skills}>
          {SKILLS.map((s) => (
            <li key={s.en}>
              <Bi t={s} />
            </li>
          ))}
        </ul>
      </section>

      <FirstTaste />
      <Varieties />

      <section className={styles.section}>
        <p>
          <Link href="/learn" className={styles.cta}>
            <Bi t={UI.startLearning} layout="inline" />
          </Link>
        </p>
      </section>
    </>
  );
}
