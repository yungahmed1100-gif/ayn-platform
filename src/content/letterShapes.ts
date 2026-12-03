/**
 * Letters whose shape changes with their place in a word, for the homepage playground.
 * Each example word puts the letter in that position. Flagged for native review like all content.
 */
export const POSITIONS = [
  { key: "isolated", ar: "وحده", en: "Alone" },
  { key: "initial", ar: "في الأول", en: "Start" },
  { key: "medial", ar: "في الوسط", en: "Middle" },
  { key: "final", ar: "في الآخر", en: "End" },
] as const;

export type Position = (typeof POSITIONS)[number]["key"];

export interface Example {
  ar: string;
  /** The word without vowel marks, used to check where the letter sits. */
  bare: string;
  meaning: string;
}

export interface LetterShape {
  letter: string;
  name: string;
  translit: string;
  /** Shapes shown with tatweel (ـ) so the joins are visible. */
  forms: Record<Position, string>;
  examples: Record<Exclude<Position, "isolated">, Example>;
  reviewStatus: "needs-native-review" | "reviewed";
}

const forms = (l: string): Record<Position, string> => ({
  isolated: l,
  initial: `${l}ـ`,
  medial: `ـ${l}ـ`,
  final: `ـ${l}`,
});

export const LETTER_SHAPES: readonly LetterShape[] = [
  {
    letter: "ب",
    name: "بَاء",
    translit: "bāʾ",
    forms: forms("ب"),
    examples: {
      initial: { ar: "بَاب", bare: "باب", meaning: "door" },
      medial: { ar: "كَبِير", bare: "كبير", meaning: "big" },
      final: { ar: "كَلْب", bare: "كلب", meaning: "dog" },
    },
    reviewStatus: "needs-native-review",
  },
  {
    letter: "ت",
    name: "تَاء",
    translit: "tāʾ",
    forms: forms("ت"),
    examples: {
      initial: { ar: "تَمْر", bare: "تمر", meaning: "dates" },
      medial: { ar: "كِتَاب", bare: "كتاب", meaning: "book" },
      final: { ar: "بَيْت", bare: "بيت", meaning: "house" },
    },
    reviewStatus: "needs-native-review",
  },
  {
    letter: "ن",
    name: "نُون",
    translit: "nūn",
    forms: forms("ن"),
    examples: {
      initial: { ar: "نُور", bare: "نور", meaning: "light" },
      medial: { ar: "بِنْت", bare: "بنت", meaning: "girl" },
      final: { ar: "اِبْن", bare: "ابن", meaning: "son" },
    },
    reviewStatus: "needs-native-review",
  },
  {
    letter: "ي",
    name: "يَاء",
    translit: "yāʾ",
    forms: forms("ي"),
    examples: {
      initial: { ar: "يَد", bare: "يد", meaning: "hand" },
      medial: { ar: "بَيْت", bare: "بيت", meaning: "house" },
      final: { ar: "عَرَبِي", bare: "عربي", meaning: "Arabic" },
    },
    reviewStatus: "needs-native-review",
  },
  {
    letter: "ع",
    name: "عَيْن",
    translit: "ʿayn",
    forms: forms("ع"),
    examples: {
      initial: { ar: "عَيْن", bare: "عين", meaning: "eye" },
      medial: { ar: "بَعِيد", bare: "بعيد", meaning: "far" },
      final: { ar: "سَبْع", bare: "سبع", meaning: "seven" },
    },
    reviewStatus: "needs-native-review",
  },
];
