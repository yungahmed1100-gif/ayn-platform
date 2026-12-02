import type { Metadata } from "next";
import { ProgressView } from "@/components/progress/ProgressView";

export const metadata: Metadata = {
  title: "What you can do",
  description: "Your Arabic progress, described as things you can do.",
};

export default function ProgressPage() {
  return <ProgressView />;
}
