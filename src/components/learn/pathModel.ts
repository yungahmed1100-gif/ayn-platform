import { LESSONS } from "@/content";
import type { Lesson } from "@/content/schema";

export const lessonKey = (lesson: Pick<Lesson, "unitSlug" | "slug">): string => `${lesson.unitSlug}/${lesson.slug}`;

/** The first lesson not yet completed, or null when all available lessons are done. */
export function nextUp(completed: Readonly<Record<string, unknown>>): Lesson | null {
  return LESSONS.find((lesson) => !(lessonKey(lesson) in completed)) ?? null;
}

