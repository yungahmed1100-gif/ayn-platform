import { LessonSchema, UnitSchema, type Capability, type Lesson, type Unit } from "./schema";
import { PATH } from "./path";
import { greetings } from "./lessons/greetings";
import { firstLetters } from "./lessons/first-letters";
import { introductions } from "./lessons/introductions";
import { cafe } from "./lessons/cafe";

/** Parsed (validated, defaults applied) curriculum. Parsing throws on malformed content. */
export const UNITS: readonly Unit[] = PATH.map((unit) => UnitSchema.parse(unit));
export const LESSONS: readonly Lesson[] = [greetings, firstLetters, introductions, cafe].map((lesson) =>
  LessonSchema.parse(lesson),
);

export function getUnit(slug: string): Unit | undefined {
  return UNITS.find((unit) => unit.slug === slug);
}

export function getLesson(unitSlug: string, lessonSlug: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.unitSlug === unitSlug && lesson.slug === lessonSlug);
}

export function lessonsInUnit(unit: Unit): Lesson[] {
  return unit.lessonSlugs
    .map((slug) => getLesson(unit.slug, slug))
    .filter((lesson): lesson is Lesson => lesson !== undefined);
}

/** The lesson after this one in path order, if any. */
export function nextLesson(lesson: Lesson): Lesson | undefined {
  const index = LESSONS.findIndex((l) => l.slug === lesson.slug && l.unitSlug === lesson.unitSlug);
  return index >= 0 ? LESSONS[index + 1] : undefined;
}

export const ALL_CAPABILITIES: readonly Capability[] = UNITS.flatMap((unit) => unit.capabilities);

export function getCapability(id: string): Capability | undefined {
  return ALL_CAPABILITIES.find((capability) => capability.id === id);
}

export function lessonHref(lesson: Pick<Lesson, "unitSlug" | "slug">): string {
  return `/learn/${lesson.unitSlug}/${lesson.slug}`;
}
