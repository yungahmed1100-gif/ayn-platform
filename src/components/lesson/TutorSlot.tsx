import type { Lesson, Step } from "@/content/schema";

/**
 * Reserved slot for the conversational tutor described in docs/agent.md.
 * Not enabled in this build: when it is, render a "Practise with the tutor" panel here,
 * backed by a server route that uses agent.md as the system prompt.
 */
export interface TutorSlotProps {
  lesson: Lesson;
  step: Step | null;
}

export function TutorSlot(props: TutorSlotProps) {
  void props;
  return null;
}
