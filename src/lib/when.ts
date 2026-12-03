import { DAY_MS } from "./srs";
import type { Label } from "./uiText";

/** "Next review" timing in both languages. Arabic counts follow number agreement (3–10 أيام, 11+ يومًا). */
export function describeWhen(dueAt: number, now: number): Label {
  const days = Math.ceil((dueAt - now) / DAY_MS);
  if (days <= 0) return { ar: "الآن", en: "now" };
  if (days === 1) return { ar: "غدًا", en: "tomorrow" };
  if (days === 2) return { ar: "بعد يومين", en: "in 2 days" };
  return { ar: `بعد ${days} ${days <= 10 ? "أيام" : "يومًا"}`, en: `in ${days} days` };
}

/** "Next review: …", or the fallback when nothing is scheduled. */
export function nextReviewLabel(dueAt: number | null, now: number, fallback: Label): Label {
  const when = dueAt === null ? fallback : describeWhen(dueAt, now);
  return { ar: `المراجعة التالية: ${when.ar}`, en: `Next review: ${when.en}.` };
}
