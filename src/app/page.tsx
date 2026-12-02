import { Hero } from "@/components/home/Hero";
import { Method } from "@/components/home/Method";
import { FirstTaste } from "@/components/home/FirstTaste";
import { PathPreview } from "@/components/home/PathPreview";
import { Varieties } from "@/components/home/Varieties";
import { WhoFor } from "@/components/home/WhoFor";
import { Invitation } from "@/components/home/Invitation";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Method />
      <FirstTaste />
      <PathPreview />
      <Varieties />
      <WhoFor />
      <Invitation />
    </>
  );
}
