"use client";

import { useId, useState, type CSSProperties } from "react";
import type { Variety } from "@/content/schema";
import { AudioControls } from "@/components/arabic/AudioControls";
import { Bi } from "@/components/ui/Bi";
import styles from "./home.module.css";

interface Form {
  variety: Variety;
  ar: string;
  name: string;
  en: string;
  translit: string;
  reviewStatus: "needs-native-review";
}

/** "How are you?" (to a man) across varieties: variation, not hierarchy. */
const FORMS: readonly Form[] = [
  { variety: "msa", name: "الفصحى", en: "Standard", ar: "كَيْفَ حَالُكَ؟", translit: "kayfa ḥāluk?", reviewStatus: "needs-native-review" },
  { variety: "egyptian", name: "المصرية", en: "Egyptian", ar: "إِزَّيَّك؟", translit: "izzayyak?", reviewStatus: "needs-native-review" },
  { variety: "levantine", name: "الشامية", en: "Levantine", ar: "كِيفَك؟", translit: "kīfak?", reviewStatus: "needs-native-review" },
  { variety: "gulf", name: "الخليجية", en: "Gulf", ar: "شْلُونَك؟", translit: "shlōnak?", reviewStatus: "needs-native-review" },
  { variety: "maghrebi", name: "المغاربية", en: "Maghrebi", ar: "لَابَاس عْلِيك؟", translit: "lābās ʿlīk?", reviewStatus: "needs-native-review" },
];

export function Varieties() {
  const name = useId();
  const [active, setActive] = useState(0);
  const form = FORMS[active];

  return (
    <section className={`${styles.section} ${styles.reveal}`} aria-labelledby="varieties-heading">
      <h2 id="varieties-heading" className={styles.sectionTitle}>
        <Bi t={{ ar: "لغة واحدة، أصوات كثيرة", en: "One language, many voices" }} />
      </h2>
      <fieldset className={styles.radios}>
        <legend lang="en">“How are you?”</legend>
        {FORMS.map((f, i) => (
          <label key={f.variety}>
            <input type="radio" name={name} checked={i === active} onChange={() => setActive(i)} />{" "}
            <Bi t={{ ar: f.name, en: f.en }} layout="inline" />
          </label>
        ))}
      </fieldset>
      <div className={styles.varietyStack}>
        {FORMS.map((f, i) => {
          const d = i - active;
          if (d === 0) return null;
          return (
            <div
              key={f.variety}
              aria-hidden="true"
              className={styles.varietyCard}
              style={{ "--d": d, "--abs": Math.abs(d) } as CSSProperties}
            >
              <span lang="ar">{f.ar}</span>
            </div>
          );
        })}
        <div key={form.variety} className={`${styles.varietyCard} ${styles.varietyFront}`} aria-live="polite">
          <p lang="ar" className={styles.varietyArabic}>
            {form.ar}
          </p>
          <p lang="en" className={styles.translit}>
            {form.translit}
          </p>
          {form.variety === "msa" ? <AudioControls text={form.ar} /> : null}
        </div>
      </div>
    </section>
  );
}
