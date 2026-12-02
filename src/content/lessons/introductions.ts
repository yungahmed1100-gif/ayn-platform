import type { LessonInput } from "./types";

export const introductions: LessonInput = {
  slug: "introduce-yourself",
  unitSlug: "first-conversations",
  title: "Introduce yourself",
  titleAr: "عرّف بنفسك",
  outcome: "Say your name, ask someone theirs, and say where you're from.",
  why: "Names and where you're from are the start of most new conversations, whether in a café, a class or online.",
  minutes: 12,
  variety: "msa",
  newItemIds: ["ismi", "ma-ismuka", "ma-ismuki", "ana-min", "tasharrafna"],
  capabilityId: "introduce",
  steps: [
    {
      kind: "notice",
      title: "Meeting at a language exchange",
      setting: "Sara meets Karim.",
      lines: [
        { speaker: "Sara", ar: "مَرْحَبًا! اِسْمِي سَارَة. مَا اسْمُكَ؟", translit: "marḥaban! ismī sāra. mā smuka?", meaning: "Hello! My name is Sara. What's your name?" },
        { speaker: "Karim", ar: "اِسْمِي كَرِيم. أَنَا مِنْ تُونِس.", translit: "ismī karīm. ana min tūnis.", meaning: "My name is Karim. I'm from Tunisia." },
        { speaker: "Sara", ar: "تَشَرَّفْنَا!", translit: "tasharrafnā!", meaning: "Nice to meet you!" },
      ],
      question: {
        type: "choose",
        prompt: "Where is Karim from?",
        options: [
          { label: "Tunisia", arabic: false },
          { label: "Egypt", arabic: false, why: "Look after أَنَا مِنْ (I'm from)." },
          { label: "Canada", arabic: false, why: "Look after أَنَا مِنْ (I'm from)." },
        ],
        answer: 0,
        itemIds: [],
        hint: "The word after أَنَا مِنْ.",
        hideTranslit: false,
      },
    },
    {
      kind: "clarify",
      title: "Two useful frames",
      body: ["اِسْمِي + name. No “is” needed.", "Asking: -ka to a man, -ki to a woman."],
      itemIds: ["ismi", "ma-ismuka", "ma-ismuki", "ana-min", "tasharrafna"],
      pattern: { ar: "اِسْمِي ___", gloss: "My name is ___" },
      culture: "Standard Arabic. Each region has its own everyday version.",
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "build",
        prompt: "Build: “My name is Sara.”",
        answer: ["اِسْمِي", "سَارَة"],
        distractors: ["مَا"],
        itemIds: ["ismi"],
        hint: "Start with اِسْمِي.",
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "choose",
        prompt: "Ask a woman her name.",
        options: [
          { label: "مَا اسْمُكَ؟", arabic: true, translit: "mā smuka?", why: "-ka is for a man." },
          { label: "مَا اسْمُكِ؟", arabic: true, translit: "mā smuki?" },
        ],
        answer: 1,
        itemIds: ["ma-ismuki"],
        hint: "-ka or -ki?",
        hideTranslit: false,
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "type-arabic",
        prompt: "Type “I'm from”.",
        answer: "أنا من",
        accept: ["انا من"],
        keys: ["أ", "ا", "ن", "م", "ي", "ت"],
        itemIds: ["ana-min"],
        hint: "أَنَا + مِنْ",
      },
    },
    {
      kind: "exercise",
      stage: "retrieval",
      exercise: {
        type: "choose",
        prompt: "Recall: hello, any time of day.",
        options: [
          { label: "مَرْحَبًا", arabic: true },
          { label: "صَبَاحُ النُّورِ", arabic: true, why: "That replies to “good morning”." },
          { label: "تَشَرَّفْنَا", arabic: true, why: "That comes after names." },
        ],
        answer: 0,
        itemIds: ["marhaban"],
        hint: "The all-purpose hello.",
        hideTranslit: true,
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "personal-frame",
        prompt: "Your turn. Fill in, then say it.",
        frame: "name-and-country",
        itemIds: ["ismi", "ana-min"],
      },
    },
    {
      kind: "roleplay",
      roleplay: {
        scene: "Meet Nadia.",
        role: "You are meeting Nadia for the first time.",
        turns: [
          {
            speaker: "Nadia",
            partner: { ar: "مَرْحَبًا!", translit: "marḥaban!", meaning: "Hello!" },
            choices: [
              { line: { ar: "مَرْحَبًا!", translit: "marḥaban!", meaning: "Hello!" }, ok: true, feedback: "Natural." },
              { line: { ar: "تَشَرَّفْنَا!", translit: "tasharrafnā!", meaning: "Nice to meet you!" }, ok: false, feedback: "Too early. Reply to the hello first." },
            ],
          },
          {
            speaker: "Nadia",
            partner: { ar: "اِسْمِي نَادِيَة. مَا اسْمُكَ؟", translit: "ismī nādiya. mā smuka?", meaning: "My name is Nadia. What's your name?" },
            choices: [
              { line: { ar: "اِسْمِي …", translit: "ismī … (your name)", meaning: "My name is … (your name)" }, ok: true, feedback: "Natural." },
              { line: { ar: "مَا اسْمُكِ؟", translit: "mā smuki?", meaning: "What's your name? (to a woman)" }, ok: false, feedback: "She asked yours. Answer with اِسْمِي." },
            ],
          },
          {
            speaker: "Nadia",
            partner: { ar: "أَنَا مِنْ تُونِس.", translit: "ana min tūnis.", meaning: "I'm from Tunisia." },
            choices: [
              { line: { ar: "صَبَاحُ النُّورِ", translit: "ṣabāḥu n-nūr", meaning: "Good morning (reply)" }, ok: false, feedback: "That answers “good morning”." },
              { line: { ar: "تَشَرَّفْنَا!", translit: "tasharrafnā!", meaning: "Nice to meet you!" }, ok: true, feedback: "Natural." },
            ],
          },
        ],
        itemIds: ["ismi", "tasharrafna"],
      },
    },
  ],
};
