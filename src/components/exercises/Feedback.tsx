import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import styles from "./exercises.module.css";

export type FeedbackTone = "success" | "retry" | "info" | "shown";

const TONE: Record<FeedbackTone, { icon: IconName; title: string }> = {
  success: { icon: "check", title: "That works" },
  retry: { icon: "lightbulb", title: "Nearly. Here's a hint" },
  info: { icon: "info", title: "Good to know" },
  shown: { icon: "eye", title: "Here's the answer" },
};

interface FeedbackProps {
  tone: FeedbackTone;
  title?: string;
  children?: ReactNode;
}

/**
 * Feedback order (agent.md §1.4): meaning first, then one useful correction, then a better
 * version and a retry. Status is never colour alone: always icon + words.
 */
export function Feedback({ tone, title, children }: FeedbackProps) {
  const { icon, title: defaultTitle } = TONE[tone];
  return (
    <div className={`${styles.feedback} ${styles[`feedback-${tone}`]}`}>
      <Icon name={icon} size={20} className={styles.feedbackIcon} />
      <div className={styles.feedbackBody}>
        <p className={styles.feedbackTitle}>{title ?? defaultTitle}</p>
        {children ? <div className={styles.feedbackText}>{children}</div> : null}
      </div>
    </div>
  );
}

/** Polite live region so screen readers announce feedback without stealing focus. */
export function LiveRegion({ children }: { children: ReactNode }) {
  return (
    <div aria-live="polite" aria-atomic="true" className={styles.live}>
      {children}
    </div>
  );
}
