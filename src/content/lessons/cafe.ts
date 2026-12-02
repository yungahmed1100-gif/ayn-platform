import type { LessonInput } from "./types";

export const cafe: LessonInput = {
  slug: "order-at-a-cafe",
  unitSlug: "first-conversations",
  title: "Order at a café",
  titleAr: "في المقهى",
  outcome: "Order a drink politely, say thank you, and say goodbye.",
  why: "Ordering is one of the first real exchanges travellers have. It brings together greetings, a polite request and a goodbye.",
  minutes: 12,
  variety: "msa",
  newItemIds: ["uridu", "qahwa", "shay", "min-fadlik", "shukran", "afwan", "maa-as-salama"],
  capabilityId: "order-drink",
  steps: [
    {
      kind: "notice",
      title: "At the counter",
      setting: "A café, mid-morning.",
      lines: [
        { speaker: "Barista", ar: "صَبَاحُ الْخَيْرِ!", translit: "ṣabāḥu l-khayr!", meaning: "Good morning!" },
        { speaker: "Customer", ar: "صَبَاحُ النُّورِ. أُرِيدُ قَهْوَةً، مِنْ فَضْلِكَ.", translit: "ṣabāḥu n-nūr. urīdu qahwatan, min faḍlik.", meaning: "Good morning. I'd like a coffee, please." },
        { speaker: "Barista", ar: "تَفَضَّلْ.", translit: "tafaḍḍal.", meaning: "Here you go." },
        { speaker: "Customer", ar: "شُكْرًا!", translit: "shukran!", meaning: "Thank you!" },
        { speaker: "Barista", ar: "عَفْوًا. مَعَ السَّلَامَةِ!", translit: "ʿafwan. maʿa s-salāma!", meaning: "You're welcome. Goodbye!" },
      ],
      question: {
        type: "choose",
        prompt: "What did the customer order?",
        options: [
          { label: "Coffee", arabic: false },
          { label: "Tea", arabic: false, why: "Look after أُرِيدُ (I'd like)." },
          { label: "Water", arabic: false, why: "Look after أُرِيدُ (I'd like)." },
        ],
        answer: 0,
        itemIds: [],
        hint: "The word after أُرِيدُ.",
        hideTranslit: false,
      },
    },
    {
      kind: "clarify",
      title: "One frame for any order",
      body: ["أُرِيدُ + drink + مِنْ فَضْلِكَ.", "Careful MSA adds -an: قَهْوَةً. Everyday speech: qahwa.", "شُكْرًا → عَفْوًا"],
      itemIds: ["uridu", "qahwa", "shay", "min-fadlik", "shukran", "afwan", "maa-as-salama"],
      pattern: { ar: "أُرِيدُ ___، مِنْ فَضْلِكَ", gloss: "I'd like ___, please" },
      culture: "Café habits vary by place. Copy the local style.",
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "listen-choose",
        prompt: "What is it?",
        itemId: "shay",
        options: ["tea", "coffee", "thank you"],
        answer: 0,
        hint: "Think “chai”.",
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "build",
        prompt: "Build: “I'd like tea, please.”",
        answer: ["أُرِيدُ", "شَايًا", "مِنْ فَضْلِكَ"],
        distractors: ["قَهْوَةً"],
        itemIds: ["uridu", "shay", "min-fadlik"],
        hint: "I'd like + drink + please.",
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "match",
        prompt: "Match each phrase.",
        itemIds: ["shukran", "afwan", "maa-as-salama", "qahwa"],
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "type-arabic",
        prompt: "Type “thank you”.",
        answer: "شكرا",
        accept: ["شكرًا"],
        keys: ["ش", "ك", "ر", "ا", "ق", "ه"],
        itemIds: ["shukran"],
        hint: "sh + k + r + a",
      },
    },
    {
      kind: "exercise",
      stage: "retrieval",
      exercise: {
        type: "choose",
        prompt: "Recall: give your name.",
        options: [
          { label: "اِسْمِي …", arabic: true },
          { label: "مَا اسْمُكَ؟", arabic: true, why: "That asks theirs." },
          { label: "أَنَا مِنْ …", arabic: true, why: "That's where you're from." },
        ],
        answer: 0,
        itemIds: ["ismi"],
        hint: "“My name”.",
        hideTranslit: true,
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "speak",
        prompt: "Say your order aloud.",
        itemId: "uridu",
        tip: "u-RĪ-du. Then: shāyan, min faḍlik.",
      },
    },
    {
      kind: "roleplay",
      roleplay: {
        scene: "Order a tea.",
        role: "You are the customer.",
        turns: [
          {
            speaker: "Barista",
            partner: { ar: "صَبَاحُ الْخَيْرِ!", translit: "ṣabāḥu l-khayr!", meaning: "Good morning!" },
            choices: [
              { line: { ar: "صَبَاحُ النُّورِ!", translit: "ṣabāḥu n-nūr!", meaning: "Good morning!" }, ok: true, feedback: "Natural." },
              { line: { ar: "مَعَ السَّلَامَةِ!", translit: "maʿa s-salāma!", meaning: "Goodbye!" }, ok: false, feedback: "That's goodbye. You just arrived." },
            ],
          },
          {
            speaker: "Barista",
            partner: { ar: "مَاذَا تُرِيدُ؟", translit: "mādhā turīd?", meaning: "What would you like?" },
            choices: [
              { line: { ar: "شُكْرًا", translit: "shukran", meaning: "Thank you" }, ok: false, feedback: "Order first: أُرِيدُ + drink." },
              { line: { ar: "أُرِيدُ شَايًا، مِنْ فَضْلِكَ.", translit: "urīdu shāyan, min faḍlik.", meaning: "I'd like tea, please." }, ok: true, feedback: "Natural." },
            ],
          },
          {
            speaker: "Barista",
            partner: { ar: "تَفَضَّلْ.", translit: "tafaḍḍal.", meaning: "Here you go." },
            choices: [
              { line: { ar: "شُكْرًا!", translit: "shukran!", meaning: "Thank you!" }, ok: true, feedback: "Natural." },
              { line: { ar: "عَفْوًا", translit: "ʿafwan", meaning: "You're welcome" }, ok: false, feedback: "That's the barista's line." },
            ],
          },
          {
            speaker: "Barista",
            partner: { ar: "عَفْوًا. مَعَ السَّلَامَةِ!", translit: "ʿafwan. maʿa s-salāma!", meaning: "You're welcome. Goodbye!" },
            choices: [
              { line: { ar: "مَعَ السَّلَامَةِ!", translit: "maʿa s-salāma!", meaning: "Goodbye!" }, ok: true, feedback: "Natural." },
              { line: { ar: "مَرْحَبًا!", translit: "marḥaban!", meaning: "Hello!" }, ok: false, feedback: "That's hello. Echo the goodbye." },
            ],
          },
        ],
        itemIds: ["uridu", "shay", "min-fadlik", "shukran", "maa-as-salama"],
      },
    },
  ],
};
