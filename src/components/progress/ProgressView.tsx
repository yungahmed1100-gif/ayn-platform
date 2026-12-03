"use client";

import Link from "next/link";
import { useState } from "react";
import { ALL_CAPABILITIES } from "@/content";
import { UI } from "@/lib/uiText";
import { useProgressHydrated } from "@/hooks/useProgressHydration";
import { useProgress } from "@/stores/progress";
import { useReadingPrefs } from "@/stores/readingPrefs";
import type { Profile } from "@/stores/progressModel";
import { Bi } from "@/components/ui/Bi";
import layout from "@/styles/layout.module.css";
import styles from "./progress.module.css";

const SOLID_BOX = 3;
const SCRIPT_OPTIONS: ReadonlyArray<[Profile["script"], string]> = [
  ["transition", "At first, then fade out"],
  ["with-transliteration", "Always"],
  ["script-first", "Only when I ask"],
];

export function ProgressView() {
  const hydrated = useProgressHydrated();
  const state = useProgress();
  const harakat = useReadingPrefs((s) => s.harakat);
  const toggleHarakat = useReadingPrefs((s) => s.toggleHarakat);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!hydrated) return <div className={layout.page} aria-busy="true" />;

  const unlocked = ALL_CAPABILITIES.filter((c) => c.id in state.capabilities);
  const met = Object.keys(state.items).length;
  const solid = Object.values(state.items).filter((i) => i.box >= SOLID_BOX).length;

  return (
    <div className={layout.page}>
      <h1>
        <Bi t={{ ar: "ما تستطيع فعله", en: "What you can do" }} />
      </h1>
      {unlocked.length > 0 ? (
        <ul className={styles.list}>
          {unlocked.map((c) => (
            <li key={c.id} lang="en">
              ✓ {c.text}
            </li>
          ))}
        </ul>
      ) : (
        <p>
          <Link href="/learn" data-variant="primary">
            <Bi t={UI.startLearning} layout="inline" />
          </Link>
        </p>
      )}

      <table className={styles.stats}>
        <tbody>
          <tr>
            <th scope="row">
              <Bi t={{ ar: "كلمات وعبارات", en: "Words & phrases" }} layout="inline" />
            </th>
            <td>{met}</td>
          </tr>
          <tr>
            <th scope="row">
              <Bi t={{ ar: "ثابتة في الذاكرة", en: "Feeling solid" }} layout="inline" />
            </th>
            <td>{solid}</td>
          </tr>
          <tr>
            <th scope="row">
              <Bi t={{ ar: "دروس مكتملة", en: "Lessons done" }} layout="inline" />
            </th>
            <td>{Object.keys(state.lessons).length}</td>
          </tr>
        </tbody>
      </table>

      <fieldset className={styles.fieldset}>
        <legend>
          <Bi t={{ ar: "الإعدادات", en: "Settings" }} layout="inline" />
        </legend>
        <p>
          <label>
            <input type="checkbox" checked={harakat} onChange={toggleHarakat} />{" "}
            <Bi t={UI.vowelMarks} layout="inline" />
          </label>
        </p>
        {state.profile ? (
          <p>
            <label htmlFor="script-pref">
              <Bi t={UI.showPronunciation} layout="inline" />
            </label>{" "}
            <select
              id="script-pref"
              value={state.profile.script}
              onChange={(e) => state.setProfile({ ...state.profile!, script: e.target.value as Profile["script"] })}
            >
              {SCRIPT_OPTIONS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </p>
        ) : null}
        <p>
          {confirmReset ? (
            <>
              <button
                type="button"
                data-variant="danger-solid"
                onClick={() => {
                  state.reset();
                  setConfirmReset(false);
                }}
              >
                <Bi t={UI.confirmClear} layout="inline" />
              </button>{" "}
              <button type="button" onClick={() => setConfirmReset(false)}>
                <Bi t={UI.keep} layout="inline" />
              </button>
            </>
          ) : (
            <button type="button" data-variant="danger" onClick={() => setConfirmReset(true)}>
              <Bi t={UI.clearProgress} layout="inline" />
            </button>
          )}
        </p>
      </fieldset>
    </div>
  );
}
