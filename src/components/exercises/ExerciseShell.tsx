import type { ReactNode } from "react";
import styles from "./exercises.module.css";

interface ExerciseShellProps {
  prompt: ReactNode;
  children: ReactNode;
  /** Optional line under the prompt, e.g. how to answer. */
  instruction?: string;
}

/** One clear task at a time: the prompt is always the heading of the activity. */
export function ExerciseShell({ prompt, instruction, children }: ExerciseShellProps) {
  return (
    <section className={styles.shell}>
      <h2 className={styles.prompt}>{prompt}</h2>
      {instruction ? <p className={styles.instruction}>{instruction}</p> : null}
      <div className={styles.body}>{children}</div>
    </section>
  );
}
