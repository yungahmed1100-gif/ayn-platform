import type { Item } from "./schema";

const R = "needs-native-review" as const;

/**
 * Every word and phrase the learner meets and is reviewed on.
 * All Arabic here is flagged for review by a qualified Arabic speaker before launch.
 */
export const ITEMS: readonly Item[] = [
  // Lesson 1 — greetings
  { id: "marhaban", ar: "مَرْحَبًا", translit: "marḥaban", meaning: "Hello", variety: "msa", register: "neutral", note: "Works almost anywhere, at any time of day.", reviewStatus: R },
  { id: "as-salamu-alaykum", ar: "السَّلَامُ عَلَيْكُمْ", translit: "as-salāmu ʿalaykum", meaning: "Hello (lit. peace be upon you)", variety: "msa", register: "neutral", note: "Heard very widely in everyday life; slightly more formal than marḥaban.", reviewStatus: R },
  { id: "wa-alaykum-as-salam", ar: "وَعَلَيْكُمُ السَّلَامُ", translit: "wa-ʿalaykumu s-salām", meaning: "And peace be upon you (the reply)", variety: "msa", register: "neutral", reviewStatus: R },
  { id: "sabah-al-khayr", ar: "صَبَاحُ الْخَيْرِ", translit: "ṣabāḥu l-khayr", meaning: "Good morning", variety: "msa", register: "neutral", reviewStatus: R },
  { id: "sabah-an-nur", ar: "صَبَاحُ النُّورِ", translit: "ṣabāḥu n-nūr", meaning: "Good morning (reply; lit. morning of light)", variety: "msa", register: "neutral", reviewStatus: R },

  // Lesson 2 — first letters in real words
  { id: "bayt", ar: "بَيْت", translit: "bayt", meaning: "house", variety: "msa", register: "neutral", reviewStatus: R },
  { id: "bab", ar: "بَاب", translit: "bāb", meaning: "door", variety: "msa", register: "neutral", reviewStatus: R },
  { id: "bint", ar: "بِنْت", translit: "bint", meaning: "girl", variety: "msa", register: "neutral", reviewStatus: R },
  { id: "tin", ar: "تِين", translit: "tīn", meaning: "figs", variety: "msa", register: "neutral", reviewStatus: R },

  // Lesson 3 — introductions
  { id: "ismi", ar: "اِسْمِي", translit: "ismī", meaning: "My name is…", variety: "msa", register: "neutral", reviewStatus: R },
  { id: "ma-ismuka", ar: "مَا اسْمُكَ؟", translit: "mā smuka?", meaning: "What's your name? (to a man)", variety: "msa", register: "neutral", reviewStatus: R },
  { id: "ma-ismuki", ar: "مَا اسْمُكِ؟", translit: "mā smuki?", meaning: "What's your name? (to a woman)", variety: "msa", register: "neutral", reviewStatus: R },
  { id: "ana-min", ar: "أَنَا مِنْ", translit: "ana min", meaning: "I'm from…", variety: "msa", register: "neutral", reviewStatus: R },
  { id: "tasharrafna", ar: "تَشَرَّفْنَا", translit: "tasharrafnā", meaning: "Nice to meet you", variety: "msa", register: "neutral", reviewStatus: R },

  // Lesson 4 — at the café
  { id: "uridu", ar: "أُرِيدُ", translit: "urīdu", meaning: "I'd like… / I want…", variety: "msa", register: "neutral", reviewStatus: R },
  { id: "qahwa", ar: "قَهْوَة", translit: "qahwa", meaning: "coffee", variety: "msa", register: "neutral", reviewStatus: R },
  { id: "shay", ar: "شَاي", translit: "shāy", meaning: "tea", variety: "msa", register: "neutral", reviewStatus: R },
  { id: "min-fadlik", ar: "مِنْ فَضْلِكَ", translit: "min faḍlik", meaning: "please (to a man)", variety: "msa", register: "neutral", note: "To a woman: مِنْ فَضْلِكِ (min faḍliki).", reviewStatus: R },
  { id: "shukran", ar: "شُكْرًا", translit: "shukran", meaning: "Thank you", variety: "msa", register: "neutral", reviewStatus: R },
  { id: "afwan", ar: "عَفْوًا", translit: "ʿafwan", meaning: "You're welcome", variety: "msa", register: "neutral", reviewStatus: R },
  { id: "maa-as-salama", ar: "مَعَ السَّلَامَةِ", translit: "maʿa s-salāma", meaning: "Goodbye", variety: "msa", register: "neutral", reviewStatus: R },
];

const BY_ID: ReadonlyMap<string, Item> = new Map(ITEMS.map((item) => [item.id, item]));

export function getItem(id: string): Item {
  const item = BY_ID.get(id);
  if (!item) throw new Error(`Unknown item id: ${id}`);
  return item;
}

export function findItem(id: string): Item | undefined {
  return BY_ID.get(id);
}
