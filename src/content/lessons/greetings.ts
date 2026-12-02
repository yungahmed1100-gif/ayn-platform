import type { LessonInput } from "./types";

export const greetings: LessonInput = {
  slug: "greet-someone",
  unitSlug: "first-conversations",
  title: "Greet someone",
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
      setting: "Two colleagues arrive at work at 8:30.",
      lines: [
        { speaker: "Layla", ar: "صَبَاحُ الْخَيْرِ!", translit: "ṣabāḥu l-khayr!", meaning: "Good morning!" },
        { speaker: "Omar", ar: "صَبَاحُ النُّورِ!", translit: "ṣabāḥu n-nūr!", meaning: "Good morning! (lit. morning of light)" },
      ],
      question: {
        type: "choose",
        prompt: "What is happening here?",
        options: [
          { label: "Two people greet each other in the morning", arabic: false },
          { label: "Someone orders a coffee", arabic: false, why: "No food or drink is mentioned. Listen for صَبَاح (ṣabāḥ, morning)." },
          { label: "Two people say goodbye", arabic: false, why: "They are just arriving. Both lines begin with صَبَاح (morning)." },
        ],
        answer: 0,
        itemIds: [],
        hint: "Both lines start with the same word: صَبَاح (ṣabāḥ). It means “morning”.",
        hideTranslit: false,
      },
    },
    {
      kind: "clarify",
      title: "Greetings come in pairs",
      body: [
        "Many Arabic greetings have a set reply. The reply often echoes the greeting, or answers it with something a little warmer.",
        "“Morning of goodness” is answered with “morning of light”. “Peace be upon you” is answered with “and upon you, peace”.",
        "مَرْحَبًا (marḥaban) is the all-purpose hello. You can reply with the same word.",
      ],
      itemIds: ["sabah-al-khayr", "sabah-an-nur", "as-salamu-alaykum", "wa-alaykum-as-salam", "marhaban"],
      culture: "Greetings vary by country, region and setting. These forms are Modern Standard Arabic and are understood across the Arabic-speaking world. You will also hear local variants, and they are just as correct.",
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "listen-choose",
        prompt: "Listen. What does it mean?",
        itemId: "marhaban",
        options: ["Hello", "Thank you", "Good night"],
        answer: 0,
        hint: "It is the word you could say walking into any shop.",
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "match",
        prompt: "Match each greeting to its meaning.",
        itemIds: ["marhaban", "sabah-al-khayr", "sabah-an-nur", "as-salamu-alaykum"],
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "choose",
        prompt: "Someone says this to you. What is the most natural reply?",
        stimulus: { ar: "صَبَاحُ الْخَيْرِ", translit: "ṣabāḥu l-khayr", meaning: "Good morning" },
        options: [
          { label: "صَبَاحُ النُّورِ", arabic: true, translit: "ṣabāḥu n-nūr" },
          { label: "وَعَلَيْكُمُ السَّلَامُ", arabic: true, translit: "wa-ʿalaykumu s-salām", why: "People would understand you. But this is the reply to السَّلَامُ عَلَيْكُمْ. For a morning greeting, answer with “morning of light”." },
        ],
        answer: 0,
        itemIds: ["sabah-an-nur"],
        hint: "The reply starts with the same word as the greeting.",
        hideTranslit: false,
      },
    },
    {
      kind: "exercise",
      stage: "practice",
      exercise: {
        type: "speak",
        prompt: "Say it aloud. Listen to the model first, then record yourself.",
        itemId: "sabah-al-khayr",
        tip: "The ص in صَبَاح is a “heavy” s: let your tongue sit low and your mouth feel a little fuller. The خ is like clearing your throat gently, as in Scottish “loch”.",
      },
    },
    {
      kind: "exercise",
      stage: "retrieval",
      exercise: {
        type: "build",
        prompt: "No peeking back: someone says السَّلَامُ عَلَيْكُمْ. Build the reply.",
        answer: ["وَعَلَيْكُمُ", "السَّلَامُ"],
        distractors: ["الْخَيْرِ"],
        itemIds: ["wa-alaykum-as-salam"],
        hint: "The reply begins with وَ (wa-, “and”).",
      },
    },
    {
      kind: "roleplay",
      roleplay: {
        scene: "It is your first morning at a language school. You walk into the office.",
        role: "You are the new student.",
        turns: [
          {
            speaker: "Receptionist",
            partner: { ar: "صَبَاحُ الْخَيْرِ!", translit: "ṣabāḥu l-khayr!", meaning: "Good morning!" },
            choices: [
              { line: { ar: "صَبَاحُ النُّورِ!", translit: "ṣabāḥu n-nūr!", meaning: "Good morning!" }, ok: true, feedback: "Natural and warm: you answered a morning greeting with “morning of light”." },
              { line: { ar: "وَعَلَيْكُمُ السَّلَامُ", translit: "wa-ʿalaykumu s-salām", meaning: "And peace be upon you" }, ok: false, feedback: "That would be understood, but it is the reply to السَّلَامُ عَلَيْكُمْ. Here, صَبَاحُ النُّورِ sounds more natural." },
            ],
          },
          {
            speaker: "A teacher walking past",
            partner: { ar: "السَّلَامُ عَلَيْكُمْ", translit: "as-salāmu ʿalaykum", meaning: "Hello (peace be upon you)" },
            choices: [
              { line: { ar: "صَبَاحُ النُّورِ", translit: "ṣabāḥu n-nūr", meaning: "Good morning" }, ok: false, feedback: "Friendly, but صَبَاحُ النُّورِ answers “good morning”. The set reply here is وَعَلَيْكُمُ السَّلَامُ." },
              { line: { ar: "وَعَلَيْكُمُ السَّلَامُ", translit: "wa-ʿalaykumu s-salām", meaning: "And peace be upon you" }, ok: true, feedback: "Exactly. The reply echoes the greeting." },
            ],
          },
        ],
        itemIds: ["sabah-an-nur", "wa-alaykum-as-salam"],
      },
    },
  ],
};
