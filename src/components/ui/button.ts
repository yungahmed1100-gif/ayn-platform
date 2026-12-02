import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "dark" | "ghost" | "ghostLight" | "quiet";

/** Class names for a button or a link styled as a button. */
export function buttonClass(variant: ButtonVariant = "dark", options: { small?: boolean; block?: boolean } = {}): string {
  return [styles.button, styles[variant], options.small && styles.small, options.block && styles.block]
    .filter(Boolean)
    .join(" ");
}
