import type { z } from "zod";
import type { UnitSchema } from "./schema";

type UnitInput = z.input<typeof UnitSchema>;

/**
 * The learning path from first words to intermediate. Progress is shown as capabilities,
 * never as a race. Only unit 1 is built; the rest is the published route ahead.
 */
export const PATH: readonly UnitInput[] = [
  {
    slug: "first-conversations",
    level: "Foundations",
    title: "First conversations",
    titleAr: "محادثاتك الأولى",
    summary: "Greet people, introduce yourself, read your first letters and order a drink.",
    capabilities: [
      { id: "greet", text: "Can greet someone and reply naturally to common greetings." },
      { id: "first-letters", text: "Can recognise 6 Arabic letters and read 4 short words." },
      { id: "introduce", text: "Can say your name, ask someone's name and say where you're from." },
      { id: "order-drink", text: "Can order a drink politely and say thank you and goodbye." },
    ],
    lessonSlugs: ["greet-someone", "first-letters", "introduce-yourself", "order-at-a-cafe"],
    available: true,
  },
  {
    slug: "the-whole-alphabet",
    level: "Foundations",
    title: "The whole alphabet",
    titleAr: "الحروف كلها",
    summary: "All 28 letters in real words: shop signs, names and street labels.",
    capabilities: [
      { id: "read-alphabet", text: "Can recognise all 28 letters in their connected forms." },
      { id: "sound-out", text: "Can sound out short, unfamiliar words that have vowel marks." },
    ],
    lessonSlugs: [],
    available: false,
  },
  {
    slug: "everyday-exchanges",
    level: "A1",
    title: "Everyday exchanges",
    titleAr: "تعاملات يومية",
    summary: "Numbers, prices, family and simple questions about daily life.",
    capabilities: [
      { id: "prices", text: "Can ask how much something costs and understand the answer." },
      { id: "family", text: "Can talk about your family in a few simple sentences." },
    ],
    lessonSlugs: [],
    available: false,
  },
  {
    slug: "getting-around",
    level: "A1",
    title: "Getting around",
    titleAr: "التنقّل",
    summary: "Directions, transport, times and the signs you meet along the way.",
    capabilities: [
      { id: "directions", text: "Can ask for and follow simple directions." },
      { id: "times", text: "Can understand times and opening hours." },
    ],
    lessonSlugs: [],
    available: false,
  },
  {
    slug: "plans-and-past",
    level: "A2",
    title: "Plans and the past",
    titleAr: "الخطط والماضي",
    summary: "Describe your day, talk about last weekend and make plans together.",
    capabilities: [
      { id: "past", text: "Can describe what you did yesterday in a short sequence." },
      { id: "plans", text: "Can suggest a plan and agree on a time and place." },
    ],
    lessonSlugs: [],
    available: false,
  },
  {
    slug: "reading-the-city",
    level: "A2",
    title: "Reading the city",
    titleAr: "قراءة المدينة",
    summary: "Menus, notices and short messages, written without vowel marks.",
    capabilities: [
      { id: "menus", text: "Can read a simple menu without vowel marks." },
      { id: "messages", text: "Can understand and reply to a short personal message." },
    ],
    lessonSlugs: [],
    available: false,
  },
  {
    slug: "conversations-with-depth",
    level: "B1",
    title: "Conversations with depth",
    titleAr: "محادثات أعمق",
    summary: "Opinions, stories and the main idea of short news items.",
    capabilities: [
      { id: "opinions", text: "Can give and explain a simple opinion." },
      { id: "news", text: "Can understand the main idea of a short news report." },
    ],
    lessonSlugs: [],
    available: false,
  },
  {
    slug: "dialect-bridge",
    level: "B1",
    title: "Dialect bridge",
    titleAr: "جسر اللهجات",
    summary: "Carry your foundation into the spoken variety of the community you care about.",
    capabilities: [{ id: "dialect", text: "Can follow an everyday conversation in one chosen dialect." }],
    lessonSlugs: [],
    available: false,
  },
];
