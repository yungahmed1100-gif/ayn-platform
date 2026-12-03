"use client";

import { useId, useState } from "react";
import type { Exercise } from "@/content/schema";
import { AudioControls } from "@/components/arabic/AudioControls";
import { RichText } from "@/components/arabic/RichText";
import { Bi } from "@/components/ui/Bi";
import { UI } from "@/lib/uiText";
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
  { en: "the US", ar: "أَمْرِيكَا" },
];

const OTHER = "other";

/** A personal response: the learner's own name and country in the target frame. */
export function PersonalFrame({ exercise, onComplete }: ExerciseProps<Personal>) {
  const nameId = useId();
  const countryId = useId();
  const otherId = useId();
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [other, setOther] = useState("");
  const [done, setDone] = useState(false);

  const known = COUNTRIES.find((c) => c.ar === country);
  const place = country === OTHER ? other.trim() : known?.ar;
  const placeEn = country === OTHER ? other.trim() : known?.en;
  const withCountry = exercise.frame === "name-and-country";
  const ready = name.trim().length > 0 && (!withCountry || Boolean(place));
  const spoken = `اِسْمِي ${name.trim()}.${withCountry && place ? ` أَنَا مِنْ ${place}.` : ""}`;

  return (
    <ExerciseShell prompt={<RichText text={exercise.prompt} />}>
      <p className={styles.field}>
        <label htmlFor={nameId}>
          <Bi t={{ ar: "اسمك", en: "Your name" }} layout="inline" />
        </label>
        <input id={nameId} value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" />
      </p>
      {withCountry ? (
        <p className={styles.field}>
          <label htmlFor={countryId}>
            <Bi t={{ ar: "من أين أنت؟", en: "From" }} layout="inline" />
          </label>
          <select id={countryId} value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="">—</option>
            {COUNTRIES.map((c) => (
              <option key={c.ar} value={c.ar}>
                {c.en}
              </option>
            ))}
            <option value={OTHER}>Other · أخرى</option>
          </select>
        </p>
      ) : null}
      {country === OTHER ? (
        <p className={styles.field}>
          <label htmlFor={otherId}>
            <Bi t={{ ar: "المكان", en: "Place" }} layout="inline" />
          </label>
          <input id={otherId} value={other} onChange={(e) => setOther(e.target.value)} />
        </p>
      ) : null}
      {ready ? (
        <div className={styles.personal}>
          <p lang="ar" className={styles.personalArabic}>
            اِسْمِي <bdi>{name.trim()}</bdi>.
            {withCountry && place ? (
              <>
                {" "}
                أَنَا مِنْ <bdi>{place}</bdi>.
              </>
            ) : null}
          </p>
          <p lang="en" className="muted">
            My name is {name.trim()}.{withCountry && placeEn ? ` I'm from ${placeEn}.` : ""}
          </p>
          <AudioControls text={spoken} />
        </div>
      ) : null}
      {!done ? (
        <p className={styles.actions}>
          <button
            type="button"
            data-variant="primary"
            disabled={!ready}
            onClick={() => {
              setDone(true);
              onComplete({ outcome: "first-try", itemIds: exercise.itemIds });
            }}
          >
            <Bi t={UI.saidIt} layout="inline" />
          </button>
        </p>
      ) : null}
      <LiveRegion>{done ? <Feedback tone="success" title={UI.gotIt} /> : null}</LiveRegion>
    </ExerciseShell>
  );
}
