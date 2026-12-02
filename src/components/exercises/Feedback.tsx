import type { ReactNode } from "react";
import { UI, type Label } from "@/lib/uiText";
import { Bi } from "@/components/ui/Bi";
import styles from "./exercises.module.css";

export type FeedbackTone = "success" | "retry" | "info" | "shown";

const TITLE: Record<FeedbackTone, Label> = {
  success: UI.correct,
  retry: UI.hint,
  info: UI.done,
  shown: UI.answer,
};

const MARK: Record<FeedbackTone, string> = { success: "✓", retry: "↻", info: "✓", shown: "→" };

interface FeedbackProps {
  tone: FeedbackTone;
  title?: Label;
  children?: ReactNode;
}

/** Meaning first, one fix, then retry. Status is never colour alone: symbol + words. */
export function Feedback({ tone, title, children }: FeedbackProps) {
  return (
    <div className={`${styles.feedback} ${styles[tone]}`}>
      <p className={styles.feedbackTitle}>
        <span aria-hidden="true">{MARK[tone]} </span>
        <Bi t={title ?? TITLE[tone]} layout="inline" />
      </p>
      {children}
    </div>
  );
}

/** Polite live region: feedback is announced without moving focus. */
export function LiveRegion({ children }: { children: ReactNode }) {
  return (
    <div aria-live="polite" aria-atomic="true">
      {children}
    </div>
  );
}
