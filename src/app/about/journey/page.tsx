import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import AboutJourneySection from "@/components/UI/AboutJourneySection";

export const metadata: Metadata = {
  title: "Our Journey | INDSTAAL Company History & Milestones",
  description:
    "Explore the growth of INDSTAAL from our inception in 2014 to becoming Gujarat's premier heavy steel fabrication & PEB manufacturer.",
};

export default function JourneyPage() {
  return (
    <main className="w-full bg-white">
      <PageHero
        title="Our journey"
        imageSrc="/industrial-hero.png"
        imageAlt="INDSTAAL Industrial & PEB Engineering Growth"
      />

      <AboutJourneySection />
    </main>
  );
}
