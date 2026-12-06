/** Words the hero particles spell, in order. `shape` is drawn (no harakat: they read as noise). */
export interface ParticleWord {
  shape: string;
  label: string;
  translit: string;
  meaning: string;
}

export const PARTICLE_WORDS: readonly ParticleWord[] = [
  { shape: "ع", label: "عَيْن", translit: "ʿayn", meaning: "Ain: an eye, and a spring of water" },
  { shape: "أهلًا وسهلًا", label: "أَهْلًا وَسَهْلًا", translit: "ahlan wa sahlan", meaning: "Welcome" },
  { shape: "عُمان", label: "عُمَان", translit: "ʿumān", meaning: "Oman" },
  { shape: "مجلس", label: "مَجْلِس", translit: "majlis", meaning: "The room where guests are received" },
  { shape: "قهوة", label: "قَهْوَة", translit: "qahwa", meaning: "Coffee, poured for every guest" },
  { shape: "سلام", label: "سَلَام", translit: "salām", meaning: "Peace" },
];
