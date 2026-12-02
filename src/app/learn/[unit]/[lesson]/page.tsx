import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LESSONS, getCapability, getLesson, lessonHref, nextLesson } from "@/content";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

interface LessonPageProps {
  params: Promise<{ unit: string; lesson: string }>;
}

export function generateStaticParams() {
  return LESSONS.map((lesson) => ({ unit: lesson.unitSlug, lesson: lesson.slug }));
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { unit, lesson: slug } = await params;
  const lesson = getLesson(unit, slug);
  return lesson ? { title: `${lesson.titleAr} · ${lesson.title}`, description: `You can ${lesson.outcome.toLowerCase()}` } : {};
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { unit, lesson: slug } = await params;
  const lesson = getLesson(unit, slug);
  if (!lesson) notFound();
  const capability = getCapability(lesson.capabilityId);
  const upcoming = nextLesson(lesson);

  return (
    <LessonPlayer
      lesson={lesson}
      capabilityText={capability?.text ?? lesson.outcome}
      next={upcoming ? { title: upcoming.title, titleAr: upcoming.titleAr, href: lessonHref(upcoming) } : null}
    />
  );
}
