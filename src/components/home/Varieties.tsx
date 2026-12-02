"use client";

import { useState } from "react";
import type { Variety } from "@/content/schema";
import { VARIETY_LABEL } from "@/content/schema";
import { AudioControls } from "@/components/arabic/AudioControls";
import styles from "./home.module.css";

interface Form {
  variety: Variety;
  where: string;
  ar: string;
  translit: string;
  note: string;
  reviewStatus: "needs-native-review";
}

/** "How are you?" (to a man) across varieties. Shown as variation, not a hierarchy. */
const FORMS: readonly Form[] = [
  { variety: "msa", where: "Shared across the Arabic-speaking world", ar: "كَيْفَ حَالُكَ؟", translit: "kayfa ḥāluk?", note: "Standard form: media, writing and formal speech, understood everywhere.", reviewStatus: "needs-native-review" },
  { variety: "egyptian", where: "Egypt", ar: "إِزَّيَّك؟", translit: "izzayyak?", note: "Heard all over the region thanks to Egyptian film and TV.", reviewStatus: "needs-native-review" },
  { variety: "levantine", where: "Lebanon, Syria, Jordan, Palestine", ar: "كِيفَك؟", translit: "kīfak?", note: "Short and friendly. Notice the link to MSA kayfa.", reviewStatus: "needs-native-review" },
  { variety: "gulf", where: "The Gulf states and parts of Iraq", ar: "شْلُونَك؟", translit: "shlōnak?", note: "A completely different word, and just as normal where it's spoken.", reviewStatus: "needs-native-review" },
  { variety: "maghrebi", where: "Morocco, Algeria, Tunisia", ar: "لَابَاس عْلِيك؟", translit: "lābās ʿlīk?", note: "Literally “no harm on you?”. Answers often begin with lābās too.", reviewStatus: "needs-native-review" },
];

export function Varieties() {
  const [active, setActive] = useState(0);
  const form = FORMS[active];

  return (
    <section className={`${styles.section} ${styles.inkSection}`} aria-labelledby="varieties-heading">
      <div className={styles.sectionHead}>
        <p className={styles.sectionNumberLight}>04</p>
        <div>
          <p className={styles.kicker}>Language and culture</p>
          <h2 id="varieties-heading" className={styles.sectionTitleLight}>
            One language, many voices.
          </h2>
        </div>
        <p className={styles.sectionLeadLight}>
          Arabic is spoken across more than twenty countries, and no single place or accent represents it all. Lessons say
          which variety they use, and treat regional differences as variation, never as mistakes.
        </p>
      </div>

      <div className={styles.varieties}>
        <div className={styles.varietyTabs} role="radiogroup" aria-label="Choose a variety">
          {FORMS.map((f, i) => (
            <button
              key={f.variety}
              type="button"
              role="radio"
              aria-checked={i === active}
              className={styles.varietyTab}
              onClick={() => setActive(i)}
            >
              <span className={styles.varietyName}>{VARIETY_LABEL[f.variety]}</span>
              <span className={styles.varietyWhere}>{f.where}</span>
            </button>
          ))}
        </div>
        <div className={styles.varietyCard} aria-live="polite">
          <p className={styles.varietyQuestion}>&ldquo;How are you?&rdquo;</p>
          <p lang="ar" dir="rtl" className={styles.varietyArabic}>
            {form.ar}
          </p>
          <p className={styles.varietyTranslit}>{form.translit}</p>
          <p className={styles.varietyNote}>{form.note}</p>
          {form.variety === "msa" ? (
            <AudioControls text={form.ar} />
          ) : (
            <p className={styles.varietyAudio}>Dialect audio comes with native-speaker recordings.</p>
          )}
          <p className={styles.varietyFine}>All forms here are said to a man; endings change when talking to a woman.</p>
        </div>
      </div>
    </section>
  );
}
