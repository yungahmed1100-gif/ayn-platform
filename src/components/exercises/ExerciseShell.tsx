import type { ReactNode } from "react";
import styles from "./exercises.module.css";

interface ExerciseShellProps {
  prompt: ReactNode;
  children: ReactNode;
}

/** One task at a time: the prompt is the heading. */
export function ExerciseShell({ prompt, children }: ExerciseShellProps) {
  return (
    <section className={styles.shell}>
      <h2 className={styles.prompt}>{prompt}</h2>
      {children}
    </section>
  );
}
