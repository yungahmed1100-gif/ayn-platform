import type { Profile } from "@/stores/progressModel";

export interface Question<K extends keyof Profile = keyof Profile> {
  key: K;
  title: string;
  help?: string;
  options: ReadonlyArray<{ value: Profile[K]; label: string; detail?: string; recommended?: boolean }>;
}

/** Learner diagnosis from agent.md §2: only what is needed, one question at a time. */
export const QUESTIONS: readonly Question[] = [
  {
    key: "goal",
    title: "What would you most like Arabic for?",
    help: "This shapes the examples and situations you practise with.",
    options: [
      { value: "travel", label: "Travel", detail: "Getting around, ordering, small talk" },
      { value: "conversation", label: "Talking with people", detail: "Friends, partners, neighbours, colleagues" },
      { value: "heritage", label: "Family heritage", detail: "Reconnecting with a language in your family" },
      { value: "culture", label: "Culture", detail: "Film, music, literature, food" },
      { value: "reading", label: "Reading", detail: "Signs, menus, texts and eventually books" },
      { value: "work", label: "Work or study", detail: "A professional or academic need" },
      { value: "other", label: "Something else" },
    ],
  },
  {
    key: "level",
    title: "Where are you starting from?",
    help: "There's no wrong answer. You can change this any time.",
    options: [
      { value: "new", label: "Complete beginner", detail: "Arabic is new to me" },
      { value: "some-phrases", label: "I know a few phrases", detail: "Greetings, thank you, that kind of thing" },
      { value: "can-read", label: "I can read the script", detail: "Slowly, maybe with vowel marks" },
      { value: "conversational", label: "I can hold a simple conversation" },
      { value: "unsure", label: "I'm not sure" },
    ],
  },
  {
    key: "minutes",
    title: "How long is a comfortable session for you?",
    help: "Short, regular sessions beat long, rare ones. Pick what you can keep up.",
    options: [
      { value: "5", label: "About 5 minutes", detail: "A quick review, or half a lesson" },
      { value: "10", label: "About 10 minutes", detail: "One lesson", recommended: true },
      { value: "20", label: "About 20 minutes", detail: "A lesson plus review" },
    ],
  },
  {
    key: "variety",
    title: "Which Arabic do you want to learn?",
    help: "Arabic has a shared standard form and many spoken dialects. None is more “real” than another.",
    options: [
      { value: "msa", label: "Modern Standard Arabic", detail: "For formal writing, media and education, and understood across the Arabic-speaking world" },
      { value: "dialect", label: "A spoken dialect", detail: "For everyday conversation in a particular region or community" },
      { value: "combined", label: "Both, step by step", detail: "A shared foundation first, then a dialect for speaking", recommended: true },
      { value: "undecided", label: "I'm not sure yet" },
    ],
  },
  {
    key: "script",
    title: "How do you want to handle the Arabic script?",
    help: "Transliteration (Arabic written in Latin letters) helps at first. It works best as a bridge, not a replacement.",
    options: [
      { value: "transition", label: "Ease me in", detail: "Show pronunciation at first, and fade it out as words become familiar", recommended: true },
      { value: "with-transliteration", label: "Always show pronunciation", detail: "Keep the Latin-letter support visible" },
      { value: "script-first", label: "Script first", detail: "Hide pronunciation unless I tap for it" },
    ],
  },
];
