import Image from "next/image";
import styles from "./AynMark.module.css";

/** Trimmed mark aspect ratio (width / height) from public/brand/ayn-mark.webp. */
const ASPECT = 454 / 960;
const MIN_HEIGHT = 24;

interface AynMarkProps {
  /** gold = the photographic gold mark (use on Ink only); ink / ivory = flat single-colour versions. */
  variant?: "gold" | "ink" | "ivory";
  height: number;
  /** Accessible name. Omit when the mark is decorative. */
  label?: string;
  priority?: boolean;
  className?: string;
}

/**
 * The ع mark. Enforces the identity's 24px minimum size. Flat versions are drawn with a CSS
 * mask of the mark's alpha channel so they stay crisp, without bevels or shadows.
 */
export function AynMark({ variant = "ink", height, label, priority = false, className }: AynMarkProps) {
  const h = Math.max(MIN_HEIGHT, height);
  const w = Math.round(h * ASPECT);
  const a11y = label ? { role: "img" as const, "aria-label": label } : { "aria-hidden": true as const };

  if (variant === "gold") {
    return (
      <Image
        src={h > 200 ? "/brand/ayn-mark.webp" : "/brand/ayn-mark-sm.webp"}
        width={w}
        height={h}
        alt={label ?? ""}
        priority={priority}
        className={className}
      />
    );
  }

  return (
    <span
      {...a11y}
      className={[styles.flat, styles[variant], h > 200 && styles.large, className].filter(Boolean).join(" ")}
      style={{ width: w, height: h }}
    />
  );
}
