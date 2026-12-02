import type { z } from "zod";
import type { LessonSchema } from "../schema";

/** Authoring shape for lessons (defaults are filled in by schema parsing). */
export type LessonInput = z.input<typeof LessonSchema>;
