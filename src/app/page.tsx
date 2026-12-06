import Link from "next/link";
import { UI } from "@/lib/uiText";
import { ITEMS } from "@/content/items";
import { AynMark } from "@/components/brand/AynMark";
import { Bi } from "@/components/ui/Bi";
import { HeroStage } from "@/components/home/HeroStage";
import { LetterShapes } from "@/components/home/LetterShapes";
import { FirstTaste } from "@/components/home/FirstTaste";
import { StoryMap } from "@/components/home/storymap/StoryMap";
import { Mission } from "@/components/home/Mission";
import { OmanCulture } from "@/components/home/OmanCulture";
import { SkillIcon } from "@/components/home/SkillIcon";
import hero from "@/components/home/hero.module.css";
import styles from "@/components/home/home.module.css";

const SKILLS = [
  { ar: "استمع", en: "Listen", icon: "listen" },
  { ar: "تكلّم", en: "Speak", icon: "speak" },
  { ar: "اقرأ", en: "Read", icon: "read" },
  { ar: "اكتب", en: "Write", icon: "write" },
  { ar: "راجِع", en: "Review", icon: "review" },
] as const;

/** Short everyday words that drift across the page. Decorative; the lessons teach them properly. */
const RIBBON = ITEMS.filter((item) => item.ar.length <= 16).slice(0, 14);

export default function HomePage() {
  return (
    <>
      <HeroStage>
        <h1 id="hero-heading" className={hero.title}>
          <span lang="ar">العربية تفتح لك أبوابًا جديدة</span>
          <span lang="en" className={hero.titleEn}>
            Arabic opens new doors for you.
          </span>
        </h1>
        <p lang="en" className={hero.lead}>
          Arabic and the culture of Oman, in short, real lessons for adults.
        </p>
        <p className={hero.actions}>
          <Link href="/learn" className={hero.cta}>
            <Bi t={UI.startLearning} layout="inline" />
          </Link>
          <a href="#try" className={hero.secondary}>
            <Bi t={{ ar: "جرّب الآن", en: "Try it now" }} layout="inline" />
          </a>
        </p>
      </HeroStage>

      <section className={styles.skillsWrap} aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="visually-hidden">
          How it works
        </h2>
        <ul className={styles.skills}>
          {SKILLS.map((s, i) => (
            <li key={s.en} className={styles.skill} style={{ animationDelay: `calc(200ms + ${i} * var(--stagger))` }}>
              <span className={styles.skillGlyph} aria-hidden="true">
                <SkillIcon name={s.icon} />
              </span>
              <Bi t={s} />
            </li>
          ))}
        </ul>
      </section>

      <div className={styles.ribbon} aria-hidden="true">
        <div className={styles.ribbonTrack}>
          {[...RIBBON, ...RIBBON].map((item, i) => (
            <span key={`${item.id}-${i}`} className={styles.ribbonWord}>
              <span lang="ar">{item.ar}</span>
              <span lang="en">{item.meaning.split(" (")[0]}</span>
            </span>
          ))}
        </div>
      </div>

      <Mission />
      <OmanCulture />
      <StoryMap />
      <LetterShapes />
      <FirstTaste />

      <section className={`${styles.closing} ${styles.reveal}`} aria-labelledby="closing-heading">
        <AynMark variant="ivory" height={420} className={styles.closingMark} />
        <h2 id="closing-heading" className={styles.closingTitle}>
          <Bi t={{ ar: "خطوتك الأولى تبدأ الآن", en: "Your first step starts now" }} />
        </h2>
        <p>
          <Link href="/learn" className={hero.cta}>
            <Bi t={UI.startLearning} layout="inline" />
          </Link>
        </p>
      </section>
    </>
  );
}
