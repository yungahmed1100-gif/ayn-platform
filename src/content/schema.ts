import { z } from "zod";

/** Arabic variety used by a piece of content. Labelled whenever it matters. */
export const VarietySchema = z.enum(["msa", "egyptian", "levantine", "gulf", "maghrebi"]);
export type Variety = z.infer<typeof VarietySchema>;

export const VARIETY_LABEL: Record<Variety, string> = {
  msa: "Modern Standard Arabic",
  egyptian: "Egyptian Arabic",
  levantine: "Levantine Arabic",
  gulf: "Gulf Arabic",
  maghrebi: "Maghrebi Arabic (Darija)",
};

/** Every Arabic string ships flagged until a qualified Arabic reader signs it off. */
export const ReviewStatusSchema = z.enum(["needs-native-review", "reviewed"]);

const arabicText = z.string().regex(/[؀-ۿ]/, "must contain Arabic script");

/** A word or phrase the learner meets, remembers and is reviewed on. */
export const ItemSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  ar: arabicText,
  translit: z.string().min(1),
  meaning: z.string().min(1),
  variety: VarietySchema,
  register: z.enum(["neutral", "formal", "everyday"]).default("neutral"),
  note: z.string().optional(),
  reviewStatus: ReviewStatusSchema,
});
export type Item = z.infer<typeof ItemSchema>;

/** A one-off Arabic line (dialogue, scene) that is not itself a review item. */
export const LineSchema = z.object({
  ar: arabicText,
  translit: z.string().min(1),
  meaning: z.string().min(1),
});
export type Line = z.infer<typeof LineSchema>;

const hint = z.string().min(1);

const ChooseOption = z.object({
  label: z.string().min(1),
  /** When true the label is Arabic and is rendered RTL in the reading font. */
  arabic: z.boolean().default(false),
  translit: z.string().optional(),
  /** Shown when this (wrong) option is picked: meaning first, then the fix. */
  why: z.string().optional(),
});

export const ExerciseSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("listen-choose"),
    prompt: z.string(),
    itemId: z.string(),
    options: z.array(z.string()).min(2).max(4),
    answer: z.number().int().nonnegative(),
    hint,
  }),
  z.object({
    type: z.literal("choose"),
    prompt: z.string(),
    /** Optional Arabic shown large above the options. */
    stimulus: LineSchema.partial({ translit: true, meaning: true }).optional(),
    options: z.array(ChooseOption).min(2).max(4),
    answer: z.number().int().nonnegative(),
    itemIds: z.array(z.string()).default([]),
    hint,
    /** Reduce support: hide transliteration on Arabic options. */
    hideTranslit: z.boolean().default(false),
  }),
  z.object({
    type: z.literal("match"),
    prompt: z.string(),
    itemIds: z.array(z.string()).min(3).max(5),
  }),
  z.object({
    type: z.literal("build"),
    prompt: z.string(),
    /** Words in reading order (right to left when displayed). */
    answer: z.array(arabicText).min(2),
    distractors: z.array(arabicText).default([]),
    itemIds: z.array(z.string()).default([]),
    hint,
  }),
  z.object({
    type: z.literal("type-arabic"),
    prompt: z.string(),
    answer: arabicText,
    accept: z.array(arabicText).default([]),
    /** Letters offered on the on-screen keyboard. */
    keys: z.array(z.string().min(1)).min(2),
    itemIds: z.array(z.string()).default([]),
    hint,
  }),
  z.object({
    type: z.literal("speak"),
    prompt: z.string(),
    itemId: z.string(),
    tip: z.string(),
  }),
  z.object({
    type: z.literal("trace"),
    prompt: z.string(),
    letter: arabicText,
    name: z.string(),
  }),
  z.object({
    type: z.literal("personal-frame"),
    prompt: z.string(),
    frame: z.enum(["name", "name-and-country"]),
    itemIds: z.array(z.string()).default([]),
  }),
]);
export type Exercise = z.infer<typeof ExerciseSchema>;

const RoleplayChoice = z.object({
  line: LineSchema,
  ok: z.boolean(),
  feedback: z.string(),
});

export const RoleplaySchema = z.object({
  scene: z.string(),
  role: z.string(),
  turns: z
    .array(
      z.object({
        speaker: z.string(),
        partner: LineSchema,
        choices: z.array(RoleplayChoice).min(2).max(3),
      }),
    )
    .min(1),
  itemIds: z.array(z.string()).default([]),
});
export type Roleplay = z.infer<typeof RoleplaySchema>;

export const LetterSchema = z.object({
  char: arabicText,
  name: z.string(),
  sound: z.string(),
  forms: z.object({
    isolated: arabicText,
    initial: arabicText,
    medial: arabicText,
    final: arabicText,
  }),
  note: z.string().optional(),
});
export type Letter = z.infer<typeof LetterSchema>;

export const StageSchema = z.enum(["notice", "clarify", "practice", "retrieval", "task"]);
export type Stage = z.infer<typeof StageSchema>;

export const StepSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("notice"),
    title: z.string(),
    setting: z.string(),
    lines: z.array(LineSchema.extend({ speaker: z.string() })).min(1),
    question: ExerciseSchema,
  }),
  z.object({
    kind: z.literal("clarify"),
    title: z.string(),
    body: z.array(z.string()).min(1),
    itemIds: z.array(z.string()).default([]),
    pattern: z.object({ ar: arabicText, gloss: z.string() }).optional(),
    culture: z.string().optional(),
  }),
  z.object({
    kind: z.literal("letters"),
    title: z.string(),
    intro: z.string(),
    letters: z.array(LetterSchema).min(1),
  }),
  z.object({
    kind: z.literal("exercise"),
    stage: z.enum(["practice", "retrieval", "task"]),
    exercise: ExerciseSchema,
  }),
  z.object({
    kind: z.literal("roleplay"),
    roleplay: RoleplaySchema,
  }),
]);
export type Step = z.infer<typeof StepSchema>;

export const CapabilitySchema = z.object({
  id: z.string(),
  /** Written as "Can …" — progress is described as what the learner can do. */
  text: z.string().startsWith("Can "),
});
export type Capability = z.infer<typeof CapabilitySchema>;

export const LessonSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  unitSlug: z.string(),
  title: z.string(),
  titleAr: arabicText,
  /** Observable goal, phrased as an action. */
  outcome: z.string(),
  why: z.string(),
  minutes: z.number().int().positive(),
  variety: VarietySchema,
  newItemIds: z.array(z.string()),
  capabilityId: z.string(),
  steps: z.array(StepSchema).min(3),
});
export type Lesson = z.infer<typeof LessonSchema>;

export const UnitSchema = z.object({
  slug: z.string(),
  level: z.enum(["Foundations", "A1", "A2", "B1"]),
  title: z.string(),
  titleAr: arabicText,
  summary: z.string(),
  capabilities: z.array(CapabilitySchema).min(1),
  lessonSlugs: z.array(z.string()),
  available: z.boolean(),
});
export type Unit = z.infer<typeof UnitSchema>;
