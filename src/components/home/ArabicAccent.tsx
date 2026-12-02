"use client";

import { useState } from "react";
import styles from "./home.module.css";

/** The Arabic brand line, offered as a learning object: tap for the meaning. */
export function ArabicAccent() {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.accent}>
      <button type="button" className={styles.accentButton} aria-expanded={open} aria-controls="accent-gloss" onClick={() => setOpen((v) => !v)}>
        <span lang="ar" dir="rtl" className={styles.accentArabic}>
          العربية تفتح لك أبوابًا جديدة
        </span>
        <span className={styles.accentHint}>{open ? "Hide meaning" : "What does this say?"}</span>
      </button>
      <p id="accent-gloss" className={styles.accentGloss} hidden={!open}>
        <em>al-ʿarabiyya taftaḥu laka abwāban jadīda</em>: “Arabic opens new doors for you.” By lesson 2 you&rsquo;ll
        recognise the letters in <span lang="ar">أبوابًا</span> (doors).
      </p>
    </div>
  );
}
