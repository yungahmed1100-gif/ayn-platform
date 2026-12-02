/** Arabic diacritics (harakat, tanween, shadda, sukun, superscript alef) and tatweel. */
const HARAKAT = /[ً-ٰٟۖ-ۭـ]/g;
const PUNCTUATION = /[،؛؟.,!?;:"'«»()\-]/g;
/** Invisible direction marks and joiners often present in pasted RTL text. */
const INVISIBLES = /[​-‏؜‪-‮⁦-⁩﻿]/g;

/** Remove vowel marks and tatweel so text can be compared by letters only. */
export function stripHarakat(text: string): string {
  return text.replace(HARAKAT, "");
}

/**
 * Lenient normalisation for learner input: beginners type without vowel marks
 * and often without hamza, so those differences should not count as errors.
 * NFKC folds presentation forms (e.g. the lam-alef ligature) into plain letters.
 */
export function normalizeArabic(text: string): string {
  return stripHarakat(text.normalize("NFKC").replace(INVISIBLES, ""))
    .replace(/[أإآٱ]/g, "ا") // أ إ آ ٱ → ا
    .replace(/ؤ/g, "و") // ؤ → و
    .replace(/ئ/g, "ي") // ئ → ي
    .replace(/ء/g, "") // ء
    .replace(/ة/g, "ه") // ة → ه
    .replace(/ى/g, "ي") // ى → ي
    .replace(PUNCTUATION, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** True when the learner's input matches the expected answer (or any alternative). */
export function answersMatch(input: string, expected: string | readonly string[]): boolean {
  const given = normalizeArabic(input);
  if (given.length === 0) return false;
  const targets = typeof expected === "string" ? [expected] : expected;
  return targets.some((target) => normalizeArabic(target) === given);
}
