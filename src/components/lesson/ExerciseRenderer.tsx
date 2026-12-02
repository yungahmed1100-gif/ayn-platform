"use client";

import type { Exercise } from "@/content/schema";
import { ChooseExercise } from "@/components/exercises/ChooseExercise";
import { ListenChoose } from "@/components/exercises/ListenChoose";
import { MatchPairs } from "@/components/exercises/MatchPairs";
import { BuildSentence } from "@/components/exercises/BuildSentence";
import { TypeArabic } from "@/components/exercises/TypeArabic";
import { SpeakAloud } from "@/components/exercises/SpeakAloud";
import { TraceLetter } from "@/components/exercises/TraceLetter";
import { PersonalFrame } from "@/components/exercises/PersonalFrame";
import type { ExerciseResult } from "@/components/exercises/types";

interface ExerciseRendererProps {
  exercise: Exercise;
  onComplete: (result: ExerciseResult) => void;
}

export function ExerciseRenderer({ exercise, onComplete }: ExerciseRendererProps) {
  switch (exercise.type) {
    case "choose":
      return <ChooseExercise exercise={exercise} onComplete={onComplete} />;
    case "listen-choose":
      return <ListenChoose exercise={exercise} onComplete={onComplete} />;
    case "match":
      return <MatchPairs exercise={exercise} onComplete={onComplete} />;
    case "build":
      return <BuildSentence exercise={exercise} onComplete={onComplete} />;
    case "type-arabic":
      return <TypeArabic exercise={exercise} onComplete={onComplete} />;
    case "speak":
      return <SpeakAloud exercise={exercise} onComplete={onComplete} />;
    case "trace":
      return <TraceLetter exercise={exercise} onComplete={onComplete} />;
    case "personal-frame":
      return <PersonalFrame exercise={exercise} onComplete={onComplete} />;
  }
}
