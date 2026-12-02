import type { Metadata } from "next";
import { LearnHome } from "@/components/learn/LearnHome";

export const metadata: Metadata = {
  title: "Your path",
  description: "Set up your Arabic learning path and continue where you left off.",
};

export default function LearnPage() {
  return <LearnHome />;
}
