import type { Metadata } from "next";
import { ReviewSession } from "@/components/review/ReviewSession";

export const metadata: Metadata = {
  title: "Review",
  description: "A short, spaced review of the Arabic you have learned, in a new form each time.",
};

export default function ReviewPage() {
  return <ReviewSession />;
}
