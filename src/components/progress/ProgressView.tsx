"use client";

import Link from "next/link";
import { useState } from "react";
import { ALL_CAPABILITIES } from "@/content";
import { useProgressHydrated } from "@/hooks/useProgressHydration";
import { useProgress } from "@/stores/progress";
import { useReadingPrefs } from "@/stores/readingPrefs";
import type { Profile } from "@/stores/progressModel";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/button";
import styles from "./progress.module.css";

const SOLID_BOX = 3;
const SCRIPT_LABEL: Record<Profile["script"], string> = {
  transition: "Fade out as words become familiar",
  "with-transliteration": "Always show",
  "script-first": "Hide until I tap",
};

const dateFormat = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "long" });

export function ProgressView() {
  const hydrated = useProgressHydrated();
  const state = useProgress();
  const harakat = useReadingPrefs((s) => s.harakat);
  const toggleHarakat = useReadingPrefs((s) => s.toggleHarakat);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!hydrated) return <div className={styles.placeholder} aria-busy="true" aria-label="Loading your progress" />;

  const unlocked = ALL_CAPABILITIES.filter((c) => c.id in state.capabilities);
  const ahead = ALL_CAPABILITIES.filter((c) => !(c.id in state.capabilities)).slice(0, 3);
  const met = Object.keys(state.items).length;
  const solid = Object.values(state.items).filter((item) => item.box >= SOLID_BOX).length;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Your progress</p>
        <h1 className={styles.title}>What you can do in Arabic</h1>
        <p className={styles.lead}>
          Progress here means things you can actually do. No streaks, no leaderboards. Come back when it suits you; nothing is
          lost.
        </p>
      </header>

      <section aria-labelledby="can-do" className={styles.section}>
        <h2 id="can-do" className={styles.sectionTitle}>
          You can
        </h2>
        {unlocked.length > 0 ? (
          <ol className={styles.capabilities} role="list">
            {unlocked.map((capability) => (
              <li key={capability.id} className={styles.capability}>
                <Icon name="check" size={22} className={styles.capIcon} />
                <p className={styles.capText}>{capability.text.replace(/^Can /, "")}</p>
                <p className={styles.capDate}>since {dateFormat.format(state.capabilities[capability.id].unlockedAt)}</p>
              </li>
            ))}
          </ol>
        ) : (
          <div className={styles.empty}>
            <p>Your first capability appears after lesson 1: greeting someone and replying naturally.</p>
            <Link href="/learn" className={buttonClass("primary", { small: true })}>
              Start lesson 1
            </Link>
          </div>
        )}
      </section>

      <section aria-labelledby="ahead" className={styles.section}>
        <h2 id="ahead" className={styles.sectionTitle}>
          Coming up
        </h2>
        <ul className={styles.ahead} role="list">
          {ahead.map((capability) => (
            <li key={capability.id}>
              <Icon name="spark" size={18} /> {capability.text}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="memory" className={styles.section}>
        <h2 id="memory" className={styles.sectionTitle}>
          Words and phrases
        </h2>
        <dl className={styles.stats}>
          <div>
            <dt>Met so far</dt>
            <dd>{met}</dd>
          </div>
          <div>
            <dt>Feeling solid</dt>
            <dd>{solid}</dd>
          </div>
          <div>
            <dt>Lessons completed</dt>
            <dd>{Object.keys(state.lessons).length}</dd>
          </div>
        </dl>
        <p className={styles.muted}>
          A phrase feels solid once you&rsquo;ve recalled it without help across several spaced reviews.
        </p>
      </section>

      <section aria-labelledby="settings" className={styles.section}>
        <h2 id="settings" className={styles.sectionTitle}>
          Reading settings
        </h2>
        <div className={styles.settings}>
          <div className={styles.setting}>
            <div>
              <p className={styles.settingLabel}>Vowel marks (harakat)</p>
              <p className={styles.muted}>Helpful at first. Switch them off to practise reading natural, unvowelled text.</p>
            </div>
            <button type="button" className={styles.switch} role="switch" aria-checked={harakat} onClick={toggleHarakat}>
              <span className="visually-hidden">Vowel marks</span>
              <span aria-hidden="true">{harakat ? "On" : "Off"}</span>
            </button>
          </div>
          {state.profile ? (
            <div className={styles.setting}>
              <div>
                <label htmlFor="script-pref" className={styles.settingLabel}>
                  Pronunciation in Latin letters
                </label>
                <p className={styles.muted}>Transliteration is a bridge to the script, not a replacement.</p>
              </div>
              <select
                id="script-pref"
                className={styles.select}
                value={state.profile.script}
                onChange={(event) =>
                  state.setProfile({ ...state.profile!, script: event.target.value as Profile["script"] })
                }
              >
                {(Object.keys(SCRIPT_LABEL) as Profile["script"][]).map((key) => (
                  <option key={key} value={key}>
                    {SCRIPT_LABEL[key]}
                  </option>
                ))}
              </select>
            </div>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="data" className={styles.section}>
        <h2 id="data" className={styles.sectionTitle}>
          Your data
        </h2>
        <p className={styles.muted}>Everything is stored in this browser only. Clearing it can&rsquo;t be undone.</p>
        {confirmReset ? (
          <div className={styles.confirm} role="group" aria-label="Confirm reset">
            <p>Clear all progress and answers from this browser?</p>
            <div className={styles.actions}>
              <button
                type="button"
                className={buttonClass("dark", { small: true })}
                onClick={() => {
                  state.reset();
                  setConfirmReset(false);
                }}
              >
                Yes, clear everything
              </button>
              <button type="button" className={buttonClass("ghost", { small: true })} onClick={() => setConfirmReset(false)}>
                Keep my progress
              </button>
            </div>
          </div>
        ) : (
          <button type="button" className={buttonClass("quiet", { small: true })} onClick={() => setConfirmReset(true)}>
            Clear my progress
          </button>
        )}
      </section>
    </div>
  );
}
