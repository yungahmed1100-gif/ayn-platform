import type { Label } from "@/lib/uiText";
import type { Profile } from "@/stores/progressModel";

export interface Question<K extends keyof Profile = keyof Profile> {
  key: K;
  title: Label;
  options: ReadonlyArray<{ value: Profile[K]; label: Label }>;
}

/** Learner diagnosis (agent.md §2): only what's needed, one question at a time. */
export const QUESTIONS: readonly Question[] = [
  {
    key: "goal",
    title: { ar: "لماذا تتعلّم العربية؟", en: "Why are you learning Arabic?" },
    options: [
      { value: "travel", label: { ar: "السفر", en: "Travel" } },
      { value: "conversation", label: { ar: "التحدّث مع الناس", en: "Talking with people" } },
      { value: "heritage", label: { ar: "تراث العائلة", en: "Family heritage" } },
      { value: "culture", label: { ar: "الثقافة", en: "Culture" } },
      { value: "reading", label: { ar: "القراءة", en: "Reading" } },
      { value: "work", label: { ar: "العمل أو الدراسة", en: "Work or study" } },
      { value: "other", label: { ar: "سبب آخر", en: "Other" } },
    ],
  },
  {
    key: "level",
    title: { ar: "ما مستواك؟", en: "Your level?" },
    options: [
      { value: "new", label: { ar: "مبتدئ تمامًا", en: "Complete beginner" } },
      { value: "some-phrases", label: { ar: "أعرف بعض العبارات", en: "A few phrases" } },
      { value: "can-read", label: { ar: "أقرأ الحروف", en: "I can read the script" } },
      { value: "conversational", label: { ar: "أتحدّث قليلًا", en: "Simple conversations" } },
      { value: "unsure", label: { ar: "لست متأكدًا", en: "Not sure" } },
    ],
  },
  {
    key: "minutes",
    title: { ar: "كم دقيقة في الجلسة؟", en: "Minutes per session?" },
    options: [
      { value: "5", label: { ar: "٥ دقائق", en: "5 min" } },
      { value: "10", label: { ar: "١٠ دقائق", en: "10 min" } },
      { value: "20", label: { ar: "٢٠ دقيقة", en: "20 min" } },
    ],
  },
  {
    key: "variety",
    title: { ar: "أيّ عربية؟", en: "Which Arabic?" },
    options: [
      { value: "msa", label: { ar: "الفصحى", en: "Modern Standard (understood everywhere)" } },
      { value: "dialect", label: { ar: "لهجة", en: "A spoken dialect" } },
      { value: "combined", label: { ar: "الاثنتان", en: "Both, step by step" } },
      { value: "undecided", label: { ar: "لم أقرّر", en: "Not sure yet" } },
    ],
  },
  {
    key: "script",
    title: { ar: "النطق بالحروف اللاتينية؟", en: "Pronunciation in Latin letters?" },
    options: [
      { value: "transition", label: { ar: "في البداية فقط", en: "At first, then fade out" } },
      { value: "with-transliteration", label: { ar: "دائمًا", en: "Always" } },
      { value: "script-first", label: { ar: "عند الطلب", en: "Only when I ask" } },
    ],
  },
];
