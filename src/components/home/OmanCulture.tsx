import { Bi } from "@/components/ui/Bi";
import home from "./home.module.css";
import styles from "./culture.module.css";

interface Custom {
  ar: string;
  en: string;
  body: string;
}

/** The Omani customs Ain teaches alongside the language. */
const FEATURE: Custom = {
  ar: "المجلس",
  en: "The majlis",
  body: "Where to sit, how to greet the room, and when it is time to leave.",
};

const CUSTOMS: readonly Custom[] = [
  { ar: "القهوة والتمر", en: "Coffee and dates", body: "Why the cup is small, and how to say you have had enough." },
  { ar: "التحية", en: "Greetings", body: "The long greeting, and the news you exchange after it." },
  { ar: "المناسبات", en: "Occasions", body: "Eid, weddings and condolences: the right words for each." },
  { ar: "اللهجة العُمانية", en: "Omani Arabic", body: "Everyday phrases as they are said in Oman, next to the standard form." },
];

export function OmanCulture() {
  return (
    <section className={`${styles.culture} ${home.reveal}`} aria-labelledby="oman-heading">
      <header className={styles.cultureHead}>
        <h2 id="oman-heading" className={home.sectionTitle}>
          <Bi t={{ ar: "عُمان في كل درس", en: "Oman in every lesson" }} />
        </h2>
        <p lang="en" className={styles.lead}>
          Ain pairs the Arabic you learn with the customs around it: what to say, when, and to whom, from the majlis
          to the wedding hall.
        </p>
      </header>

      <ul className={styles.bento}>
        <li className={styles.feature}>
          <span lang="ar" className={styles.featureGhost} aria-hidden="true">
            مجلس
          </span>
          <span className={styles.index} aria-hidden="true">
            01
          </span>
          <h3 className={styles.cardTitle}>
            <Bi t={{ ar: FEATURE.ar, en: FEATURE.en }} />
          </h3>
          <p lang="en">{FEATURE.body}</p>
        </li>
        {CUSTOMS.map((c, i) => (
          <li key={c.en} className={styles.card}>
            <span className={styles.index} aria-hidden="true">
              {String(i + 2).padStart(2, "0")}
            </span>
            <h3 className={styles.cardTitle}>
              <Bi t={{ ar: c.ar, en: c.en }} />
            </h3>
            <p lang="en">{c.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
