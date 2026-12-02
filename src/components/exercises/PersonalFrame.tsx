"use client";

import { useId, useState } from "react";
import type { Exercise } from "@/content/schema";
import { AudioControls } from "@/components/arabic/AudioControls";
import { buttonClass } from "@/components/ui/button";
import { ExerciseShell } from "./ExerciseShell";
import { Feedback, LiveRegion } from "./Feedback";
import type { ExerciseProps } from "./types";
import styles from "./exercises.module.css";

type Personal = Extract<Exercise, { type: "personal-frame" }>;

/** Countries without the definite article, so they slot straight into أَنَا مِنْ. */
export const COUNTRIES: ReadonlyArray<{ en: string; ar: string }> = [
  { en: "Australia", ar: "أُسْتُرَالِيَا" },
  { en: "Britain", ar: "بِرِيطَانِيَا" },
  { en: "Canada", ar: "كَنَدَا" },
  { en: "France", ar: "فَرَنْسَا" },
  { en: "Germany", ar: "أَلْمَانِيَا" },
  { en: "Indonesia", ar: "إِنْدُونِيسِيَا" },
  { en: "Italy", ar: "إِيطَالِيَا" },
  { en: "Malaysia", ar: "مَالِيزِيَا" },
  { en: "Nigeria", ar: "نَيْجِيرِيَا" },
  { en: "Pakistan", ar: "بَاكِسْتَان" },
  { en: "Spain", ar: "إِسْبَانِيَا" },
  { en: "Türkiye", ar: "تُرْكِيَا" },
  { en: "the US (everyday: Amrīkā)", ar: "أَمْرِيكَا" },
];

const OTHER = "other";

/** A low-stakes personal response: the learner's own name and country in the target frame. */
export function PersonalFrame({ exercise, onComplete }: ExerciseProps<Personal>) {
  const nameId = useId();
  const countryId = useId();
  const otherId = useId();
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [other, setOther] = useState("");
  const [done, setDone] = useState(false);

  const countryAr = COUNTRIES.find((c) => c.ar === country)?.ar;
  const place = country === OTHER ? other.trim() : countryAr;
  const withCountry = exercise.frame === "name-and-country";
  const ready = name.trim().length > 0 && (!withCountry || Boolean(place));
  const spoken = `اِسْمِي ${name.trim()}.${withCountry && place ? ` أَنَا مِنْ ${place}.` : ""}`;

  return (
    <ExerciseShell prompt={exercise.prompt}>
      <div className={styles.personalFields}>
        <div className={styles.field}>
          <label htmlFor={nameId} className={styles.fieldLabel}>
            Your name (any script)
          </label>
          <input id={nameId} className={styles.textInput} value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" />
        </div>
        {withCountry ? (
          <div className={styles.field}>
            <label htmlFor={countryId} className={styles.fieldLabel}>
              Where you&rsquo;re from
            </label>
            <select id={countryId} className={styles.textInput} value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="">Choose…</option>
              {COUNTRIES.map((c) => (
                <option key={c.ar} value={c.ar}>
                  {c.en}
                </option>
              ))}
              <option value={OTHER}>Somewhere else</option>
            </select>
          </div>
        ) : null}
        {country === OTHER ? (
          <div className={styles.field}>
            <label htmlFor={otherId} className={styles.fieldLabel}>
              Type the place (ask an Arabic speaker how it&rsquo;s said, or use English for now)
            </label>
            <input id={otherId} className={styles.textInput} value={other} onChange={(e) => setOther(e.target.value)} />
          </div>
        ) : null}
      </div>

      {ready ? (
        <div className={styles.personalCard}>
          <p lang="ar" dir="rtl" className={styles.personalArabic}>
            اِسْمِي <bdi>{name.trim()}</bdi>.
            {withCountry && place ? (
              <>
                {" "}
                أَنَا مِنْ <bdi>{place}</bdi>.
              </>
            ) : null}
          </p>
          <p className={styles.personalGloss}>
            My name is {name.trim()}.{withCountry && place ? ` I'm from ${country === OTHER ? other.trim() : COUNTRIES.find((c) => c.ar === country)?.en}.` : ""}
          </p>
          <AudioControls text={spoken} />
        </div>
      ) : null}

      {!done ? (
        <div className={styles.actions}>
          <button
            type="button"
            className={buttonClass("dark", { small: true })}
            disabled={!ready}
            onClick={() => {
              setDone(true);
              onComplete({ outcome: "first-try", itemIds: exercise.itemIds });
            }}
          >
            I said it aloud
          </button>
        </div>
      ) : null}
      <LiveRegion>
        {done ? (
          <Feedback tone="success" title="That's your introduction">
            <p>You can use it with someone new today, in person or online.</p>
          </Feedback>
        ) : null}
      </LiveRegion>
    </ExerciseShell>
  );
}
