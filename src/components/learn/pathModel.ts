import { LESSONS } from "@/content";
import type { Lesson } from "@/content/schema";
import type { Profile } from "@/stores/progressModel";

export const lessonKey = (lesson: Pick<Lesson, "unitSlug" | "slug">): string => `${lesson.unitSlug}/${lesson.slug}`;

/** The first lesson not yet completed, or null when all available lessons are done. */
export function nextUp(completed: Readonly<Record<string, unknown>>): Lesson | null {
  return LESSONS.find((lesson) => !(lessonKey(lesson) in completed)) ?? null;
}

const GOAL_LINE: Record<Profile["goal"], string> = {
  travel: "Every unit points towards moments you'll meet when travelling: greeting, ordering, asking and finding your way.",
  conversation: "Every unit builds towards real conversation, starting with the greetings and introductions that open it.",
  heritage: "Starting from the everyday phrases families use most, you'll build a foundation you can carry home.",
  culture: "You'll build the base that films, songs and books are made of, one real phrase at a time.",
  reading: "Script comes early and often, always through real words you'll see on signs, menus and pages.",
  work: "A solid foundation first: clear greetings, introductions and polite requests carry into any professional setting.",
  other: "Each lesson ends with something you can actually do in Arabic.",
};

export function goalLine(profile: Profile): string {
  return GOAL_LINE[profile.goal];
}

/** Honest notes based on the learner's answers. */
export function profileNotes(profile: Profile): string[] {
  const notes: string[] = [];
  if (profile.variety === "dialect" || profile.variety === "combined") {
    notes.push(
      "Unit 1 uses Modern Standard Arabic as a shared foundation. Dialect-specific units come later in the path, so you won't have to unlearn anything.",
    );
  }
  if (profile.level === "can-read" || profile.level === "conversational") {
    notes.push("Unit 1 may feel familiar. Move through it quickly; the review will show you what's already solid.");
  }
  if (profile.minutes === "5") {
    notes.push("Lessons take about 10–12 minutes. On short days, do a review instead. It's the best use of five minutes.");
  }
  return notes;
}
