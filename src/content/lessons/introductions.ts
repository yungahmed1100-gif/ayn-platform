import type { LessonInput } from "./types";

export const introductions: LessonInput = {
  slug: "introduce-yourself",
  unitSlug: "first-conversations",
  title: "Introduce yourself",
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
      setting: "Sara and Karim meet for the first time at a language-exchange evening.",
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
          { label: "Egypt", arabic: false, why: "Listen again for the word after أَنَا مِنْ (I'm from): tūnis." },
          { label: "Canada", arabic: false, why: "Listen again for the word after أَنَا مِنْ (I'm from): tūnis." },
        ],
        answer: 0,
        itemIds: [],
        hint: "Find أَنَا مِنْ (ana min, “I'm from”) in Karim's line. The country comes next.",
        hideTranslit: false,
      },
    },
    {
      kind: "clarify",
      title: "Two useful frames",
      body: [
        "To give your name, say اِسْمِي (ismī, “my name”) and then your name. No word for “is” is needed.",
        "To ask a name, say مَا اسْمُكَ؟ to a man or مَا اسْمُكِ؟ to a woman. Only the last vowel changes: -ka for a man, -ki for a woman.",
        "To say where you're from, use أَنَا مِنْ (ana min) and then the place.",
      ],
      itemIds: ["ismi", "ma-ismuka", "ma-ismuki", "ana-min", "tasharrafna"],
      pattern: { ar: "اِسْمِي ___", gloss: "My name is ___" },
      culture: "In everyday speech you will hear local versions too. For example, “What's your name?” is often shortened differently in each region. This lesson uses Modern Standard Arabic, which is understood everywhere.",
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "build",
        prompt: "Build the sentence: “My name is Sara.”",
        answer: ["اِسْمِي", "سَارَة"],
        distractors: ["مَا"],
        itemIds: ["ismi"],
        hint: "Start with “my name”: اِسْمِي.",
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "choose",
        prompt: "You want to ask a woman her name. Which question fits?",
        options: [
          { label: "مَا اسْمُكَ؟", arabic: true, translit: "mā smuka?", why: "She would understand you. But -ka is for a man. For a woman, end with -ki." },
          { label: "مَا اسْمُكِ؟", arabic: true, translit: "mā smuki?" },
        ],
        answer: 1,
        itemIds: ["ma-ismuki"],
        hint: "Listen to the very last vowel: -ka or -ki.",
        hideTranslit: false,
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "type-arabic",
        prompt: "Type “I'm from” in Arabic. Don't worry about vowel marks.",
        answer: "أنا من",
        accept: ["انا من"],
        keys: ["أ", "ا", "ن", "م", "ي", "ت"],
        itemIds: ["ana-min"],
        hint: "Two words: أَنَا (ana, “I”) and مِنْ (min, “from”).",
      },
    },
    {
      kind: "exercise",
      stage: "retrieval",
      exercise: {
        type: "choose",
        prompt: "Recall from lesson 1: you want to open the conversation at any time of day. What do you say?",
        options: [
          { label: "مَرْحَبًا", arabic: true },
          { label: "صَبَاحُ النُّورِ", arabic: true, why: "That is a reply to “good morning”. To open, use the all-purpose hello." },
          { label: "تَشَرَّفْنَا", arabic: true, why: "That means “nice to meet you”. It comes after the names, not before." },
        ],
        answer: 0,
        itemIds: ["marhaban"],
        hint: "It's the all-purpose hello, and you can reply with the same word.",
        hideTranslit: true,
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "personal-frame",
        prompt: "Make it yours. Fill in your name and where you're from, then say the sentences aloud.",
        frame: "name-and-country",
        itemIds: ["ismi", "ana-min"],
      },
    },
    {
      kind: "roleplay",
      roleplay: {
        scene: "At a community language-exchange evening, a woman comes over to say hello.",
        role: "You are meeting Nadia for the first time.",
        turns: [
          {
            speaker: "Nadia",
            partner: { ar: "مَرْحَبًا!", translit: "marḥaban!", meaning: "Hello!" },
            choices: [
              { line: { ar: "مَرْحَبًا!", translit: "marḥaban!", meaning: "Hello!" }, ok: true, feedback: "Good: the same word works as a reply." },
              { line: { ar: "تَشَرَّفْنَا!", translit: "tasharrafnā!", meaning: "Nice to meet you!" }, ok: false, feedback: "Friendly, but you haven't met properly yet. Reply to the hello first." },
            ],
          },
          {
            speaker: "Nadia",
            partner: { ar: "اِسْمِي نَادِيَة. مَا اسْمُكَ؟", translit: "ismī nādiya. mā smuka?", meaning: "My name is Nadia. What's your name?" },
            choices: [
              { line: { ar: "اِسْمِي …", translit: "ismī … (your name)", meaning: "My name is … (your name)" }, ok: true, feedback: "Natural. You answered with the frame اِسْمِي + your name." },
              { line: { ar: "مَا اسْمُكِ؟", translit: "mā smuki?", meaning: "What's your name? (to a woman)" }, ok: false, feedback: "She has already told you her name, and she asked yours. Answer with اِسْمِي + your name." },
            ],
          },
          {
            speaker: "Nadia",
            partner: { ar: "أَنَا مِنْ تُونِس.", translit: "ana min tūnis.", meaning: "I'm from Tunisia." },
            choices: [
              { line: { ar: "صَبَاحُ النُّورِ", translit: "ṣabāḥu n-nūr", meaning: "Good morning (reply)" }, ok: false, feedback: "That's the reply to “good morning”. To close the introductions, say “nice to meet you”." },
              { line: { ar: "تَشَرَّفْنَا!", translit: "tasharrafnā!", meaning: "Nice to meet you!" }, ok: true, feedback: "A warm way to close the introductions." },
            ],
          },
        ],
        itemIds: ["ismi", "tasharrafna"],
      },
    },
  ],
};
