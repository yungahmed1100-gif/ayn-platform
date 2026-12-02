"use client";

import { Icon } from "@/components/ui/Icon";
import styles from "./exercises.module.css";

interface ArabicKeyboardProps {
  keys: readonly string[];
  onKey: (key: string) => void;
  onBackspace: () => void;
  disabled?: boolean;
}

/** A small on-screen keyboard: most beginners have no Arabic layout installed. */
export function ArabicKeyboard({ keys, onKey, onBackspace, disabled = false }: ArabicKeyboardProps) {
  return (
    <div className={styles.keyboard} role="group" aria-label="Arabic letters">
      <div className={styles.keys} dir="rtl">
        {keys.map((key) => (
          <button
            key={key}
            type="button"
            lang="ar"
            className={styles.key}
            onClick={() => onKey(key)}
            disabled={disabled}
          >
            {key}
          </button>
        ))}
        <button type="button" className={`${styles.key} ${styles.keyWide}`} onClick={() => onKey(" ")} disabled={disabled}>
          space
        </button>
        <button type="button" className={styles.key} onClick={onBackspace} disabled={disabled} aria-label="Delete last letter">
          <Icon name="backspace" size={20} />
        </button>
      </div>
    </div>
  );
}
