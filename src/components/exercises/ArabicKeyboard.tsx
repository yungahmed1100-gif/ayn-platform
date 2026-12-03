"use client";

import { UI } from "@/lib/uiText";
import { Bi } from "@/components/ui/Bi";
import styles from "./exercises.module.css";

interface ArabicKeyboardProps {
  keys: readonly string[];
  onKey: (key: string) => void;
  onBackspace: () => void;
  disabled?: boolean;
}

/** Plain on-screen keys: most beginners have no Arabic keyboard installed. */
export function ArabicKeyboard({ keys, onKey, onBackspace, disabled = false }: ArabicKeyboardProps) {
  return (
    <p className={styles.keys} role="group" aria-label="Arabic letters">
      {keys.map((key) => (
        <button key={key} type="button" data-variant="key" lang="ar" className={styles.key} onClick={() => onKey(key)} disabled={disabled}>
          {key}
        </button>
      ))}
      <button type="button" data-variant="key" onClick={() => onKey(" ")} disabled={disabled}>
        <Bi t={UI.space} layout="inline" />
      </button>
      <button type="button" data-variant="key" onClick={onBackspace} disabled={disabled} aria-label="Delete last letter">
        ⌫ <Bi t={UI.delete} layout="inline" />
      </button>
    </p>
  );
}
