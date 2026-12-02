import type { LessonInput } from "./types";

export const greetings: LessonInput = {
  slug: "greet-someone",
  unitSlug: "first-conversations",
  title: "Greet someone",
  titleAr: "التحية",
  outcome: "Greet someone and reply naturally when they greet you.",
  why: "A greeting is the first thing you say in almost every Arabic conversation. Getting the reply right shows warmth and respect.",
  minutes: 10,
  variety: "msa",
  newItemIds: ["marhaban", "as-salamu-alaykum", "wa-alaykum-as-salam", "sabah-al-khayr", "sabah-an-nur"],
  capabilityId: "greet",
  steps: [
    {
      kind: "notice",
      title: "Listen to a morning greeting",
      setting: "Two colleagues, 8:30 am.",
      lines: [
        { speaker: "Layla", ar: "صَبَاحُ الْخَيْرِ!", translit: "ṣabāḥu l-khayr!", meaning: "Good morning!" },
        { speaker: "Omar", ar: "صَبَاحُ النُّورِ!", translit: "ṣabāḥu n-nūr!", meaning: "Good morning! (lit. morning of light)" },
      ],
      question: {
        type: "choose",
        prompt: "What's happening?",
        options: [
          { label: "Two people greet each other in the morning", arabic: false },
          { label: "Someone orders a coffee", arabic: false, why: "No drink is mentioned. صَبَاح means morning." },
          { label: "Two people say goodbye", arabic: false, why: "They are just arriving. صَبَاح means morning." },
        ],
        answer: 0,
        itemIds: [],
        hint: "صَبَاح means morning.",
        hideTranslit: false,
      },
    },
    {
      kind: "clarify",
      title: "Greetings come in pairs",
      body: ["Each greeting has a set reply.", "مَرْحَبًا works anywhere. Reply with the same word."],
      itemIds: ["sabah-al-khayr", "sabah-an-nur", "as-salamu-alaykum", "wa-alaykum-as-salam", "marhaban"],
      culture: "Standard Arabic, understood everywhere. Local variants are just as correct.",
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "listen-choose",
        prompt: "What does it mean?",
        itemId: "marhaban",
        options: ["Hello", "Thank you", "Good night"],
        answer: 0,
        hint: "You'd say it walking into a shop.",
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "match",
        prompt: "Match each greeting.",
        itemIds: ["marhaban", "sabah-al-khayr", "sabah-an-nur", "as-salamu-alaykum"],
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "choose",
        prompt: "Best reply?",
        stimulus: { ar: "صَبَاحُ الْخَيْرِ", translit: "ṣabāḥu l-khayr", meaning: "Good morning" },
        options: [
          { label: "صَبَاحُ النُّورِ", arabic: true, translit: "ṣabāḥu n-nūr" },
          { label: "وَعَلَيْكُمُ السَّلَامُ", arabic: true, translit: "wa-ʿalaykumu s-salām", why: "That replies to السَّلَامُ عَلَيْكُمْ." },
        ],
        answer: 0,
        itemIds: ["sabah-an-nur"],
        hint: "Same first word as the greeting.",
        hideTranslit: false,
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "speak",
        prompt: "Say it aloud.",
        itemId: "sabah-al-khayr",
        tip: "ص is a heavy s. خ is like Scottish “loch”.",
      },
    },
    {
      kind: "exercise",
      stage: "retrieval",
      exercise: {
        type: "build",
        prompt: "From memory: reply to السَّلَامُ عَلَيْكُمْ.",
        answer: ["وَعَلَيْكُمُ", "السَّلَامُ"],
        distractors: ["الْخَيْرِ"],
        itemIds: ["wa-alaykum-as-salam"],
        hint: "Starts with وَ (and).",
      },
    },
    {
      kind: "roleplay",
      roleplay: {
        scene: "Morning, at a language school.",
        role: "You are the new student.",
        turns: [
          {
            speaker: "Receptionist",
            partner: { ar: "صَبَاحُ الْخَيْرِ!", translit: "ṣabāḥu l-khayr!", meaning: "Good morning!" },
            choices: [
              { line: { ar: "صَبَاحُ النُّورِ!", translit: "ṣabāḥu n-nūr!", meaning: "Good morning!" }, ok: true, feedback: "Natural." },
              { line: { ar: "وَعَلَيْكُمُ السَّلَامُ", translit: "wa-ʿalaykumu s-salām", meaning: "And peace be upon you" }, ok: false, feedback: "That would be understood, but here صَبَاحُ النُّورِ fits." },
            ],
          },
          {
            speaker: "A teacher walking past",
            partner: { ar: "السَّلَامُ عَلَيْكُمْ", translit: "as-salāmu ʿalaykum", meaning: "Hello (peace be upon you)" },
            choices: [
              { line: { ar: "صَبَاحُ النُّورِ", translit: "ṣabāḥu n-nūr", meaning: "Good morning" }, ok: false, feedback: "That answers “good morning”. Reply with وَعَلَيْكُمُ السَّلَامُ." },
              { line: { ar: "وَعَلَيْكُمُ السَّلَامُ", translit: "wa-ʿalaykumu s-salām", meaning: "And peace be upon you" }, ok: true, feedback: "Exactly." },
            ],
          },
        ],
        itemIds: ["sabah-an-nur", "wa-alaykum-as-salam"],
      },
    },
  ],
};
