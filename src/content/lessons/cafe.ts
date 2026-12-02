import type { LessonInput } from "./types";

export const cafe: LessonInput = {
  slug: "order-at-a-cafe",
  unitSlug: "first-conversations",
  title: "Order at a café",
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
      setting: "A small café, mid-morning. A customer walks up to the counter.",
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
          { label: "Tea", arabic: false, why: "Listen for the word after أُرِيدُ (I'd like): qahwa, coffee." },
          { label: "Water", arabic: false, why: "Listen for the word after أُرِيدُ (I'd like): qahwa, coffee." },
        ],
        answer: 0,
        itemIds: [],
        hint: "The order comes straight after أُرِيدُ (urīdu, “I'd like”).",
        hideTranslit: false,
      },
    },
    {
      kind: "clarify",
      title: "One frame for any order",
      body: [
        "أُرِيدُ (urīdu) means “I'd like” or “I want”. Put the thing you want after it, and add مِنْ فَضْلِكَ (min faḍlik, “please”) to be polite.",
        "In careful Modern Standard Arabic the drink takes an “-an” ending: قَهْوَةً (qahwatan), شَايًا (shāyan). In everyday speech you will often hear just qahwa or shāy.",
        "Thanks and replies come in pairs again: شُكْرًا (thank you) is answered with عَفْوًا (you're welcome).",
      ],
      itemIds: ["uridu", "qahwa", "shay", "min-fadlik", "shukran", "afwan", "maa-as-salama"],
      pattern: { ar: "أُرِيدُ ___، مِنْ فَضْلِكَ", gloss: "I'd like ___, please" },
      culture: "Café culture differs a lot from place to place: what “coffee” means, how it's served and how people order. Notice what people around you say and copy the local style.",
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "listen-choose",
        prompt: "Listen. What is it?",
        itemId: "shay",
        options: ["tea", "coffee", "thank you"],
        answer: 0,
        hint: "It's a drink. You may know a related word in English: “chai”.",
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "build",
        prompt: "Build the order: “I'd like tea, please.”",
        answer: ["أُرِيدُ", "شَايًا", "مِنْ فَضْلِكَ"],
        distractors: ["قَهْوَةً"],
        itemIds: ["uridu", "shay", "min-fadlik"],
        hint: "Same frame as the dialogue: I'd like + drink + please.",
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "match",
        prompt: "Match each phrase to its meaning.",
        itemIds: ["shukran", "afwan", "maa-as-salama", "qahwa"],
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "type-arabic",
        prompt: "Type “thank you”. Vowel marks are optional.",
        answer: "شكرا",
        accept: ["شكرًا"],
        keys: ["ش", "ك", "ر", "ا", "ق", "ه"],
        itemIds: ["shukran"],
        hint: "sh + k + r + a. شُكْرًا starts with ش (three dots above).",
      },
    },
    {
      kind: "exercise",
      stage: "retrieval",
      exercise: {
        type: "choose",
        prompt: "Recall: the barista asks for your name for the order. Which frame do you use?",
        options: [
          { label: "اِسْمِي …", arabic: true },
          { label: "مَا اسْمُكَ؟", arabic: true, why: "That asks for their name. To give yours, use “my name”: اِسْمِي." },
          { label: "أَنَا مِنْ …", arabic: true, why: "That says where you're from. For your name, use اِسْمِي." },
        ],
        answer: 0,
        itemIds: ["ismi"],
        hint: "It's from lesson 3: “my name”.",
        hideTranslit: true,
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "speak",
        prompt: "Say your order aloud. Listen first, then record yourself.",
        itemId: "uridu",
        tip: "Stress the middle: u-RĪ-du. Then add your drink: urīdu shāyan, min faḍlik.",
      },
    },
    {
      kind: "roleplay",
      roleplay: {
        scene: "You're at a café counter in the morning. You'd like a tea.",
        role: "You are the customer.",
        turns: [
          {
            speaker: "Barista",
            partner: { ar: "صَبَاحُ الْخَيْرِ!", translit: "ṣabāḥu l-khayr!", meaning: "Good morning!" },
            choices: [
              { line: { ar: "صَبَاحُ النُّورِ!", translit: "ṣabāḥu n-nūr!", meaning: "Good morning!" }, ok: true, feedback: "Good: you remembered the paired reply from lesson 1." },
              { line: { ar: "مَعَ السَّلَامَةِ!", translit: "maʿa s-salāma!", meaning: "Goodbye!" }, ok: false, feedback: "That means goodbye, and you've only just arrived. Reply to the morning greeting." },
            ],
          },
          {
            speaker: "Barista",
            partner: { ar: "مَاذَا تُرِيدُ؟", translit: "mādhā turīd?", meaning: "What would you like?" },
            choices: [
              { line: { ar: "شُكْرًا", translit: "shukran", meaning: "Thank you" }, ok: false, feedback: "Polite, but they're waiting for your order. Use أُرِيدُ + drink." },
              { line: { ar: "أُرِيدُ شَايًا، مِنْ فَضْلِكَ.", translit: "urīdu shāyan, min faḍlik.", meaning: "I'd like tea, please." }, ok: true, feedback: "Clear and polite: the full frame." },
            ],
          },
          {
            speaker: "Barista",
            partner: { ar: "تَفَضَّلْ.", translit: "tafaḍḍal.", meaning: "Here you go." },
            choices: [
              { line: { ar: "شُكْرًا!", translit: "shukran!", meaning: "Thank you!" }, ok: true, feedback: "Exactly right." },
              { line: { ar: "عَفْوًا", translit: "ʿafwan", meaning: "You're welcome" }, ok: false, feedback: "That's what the barista says after your thanks. You say “thank you” first." },
            ],
          },
          {
            speaker: "Barista",
            partner: { ar: "عَفْوًا. مَعَ السَّلَامَةِ!", translit: "ʿafwan. maʿa s-salāma!", meaning: "You're welcome. Goodbye!" },
            choices: [
              { line: { ar: "مَعَ السَّلَامَةِ!", translit: "maʿa s-salāma!", meaning: "Goodbye!" }, ok: true, feedback: "A full, polite exchange from start to finish. Well done." },
              { line: { ar: "مَرْحَبًا!", translit: "marḥaban!", meaning: "Hello!" }, ok: false, feedback: "That's a hello, and you're leaving. Echo the goodbye." },
            ],
          },
        ],
        itemIds: ["uridu", "shay", "min-fadlik", "shukran", "maa-as-salama"],
      },
    },
  ],
};
