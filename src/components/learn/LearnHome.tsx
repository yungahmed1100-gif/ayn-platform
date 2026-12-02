"use client";

import { useState } from "react";
import { useProgressHydrated } from "@/hooks/useProgressHydration";
import { useProgress } from "@/stores/progress";
import { Onboarding } from "./Onboarding";
import { PathView } from "./PathView";
import styles from "./learn.module.css";

export function LearnHome() {
  const hydrated = useProgressHydrated();
  const profile = useProgress((state) => state.profile);
  const setProfile = useProgress((state) => state.setProfile);
  const [editing, setEditing] = useState(false);

  if (!hydrated) {
    return <div className={styles.placeholder} aria-busy="true" aria-label="Loading your path" />;
  }

  if (!profile || editing) {
    return (
      <Onboarding
        initial={profile}
        onDone={(next) => {
          setProfile(next);
          setEditing(false);
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  return <PathView profile={profile} onEdit={() => setEditing(true)} />;
}
