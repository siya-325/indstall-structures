import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import AboutIntroSection from "@/components/UI/AboutIntroSection";
import WhoWeAreSection from "@/components/UI/WhoWeAreSection";
import AboutJourneySection from "@/components/UI/AboutJourneySection";
import AboutStatsSection from "@/components/UI/AboutStatsSection";
import AboutPillarsSection from "@/components/UI/AboutPillarsSection";
import CertificatesSection from "@/components/UI/CertificatesSection";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about INDSTAAL, our engineering legacy, manufacturing capabilities, and commitment to structural steel excellence.",
};

export default function AboutPage() {
  return (
    <main className="w-full bg-white">
      <PageHero
        title="About us"
        imageSrc="/industrial-hero.png"
        imageAlt="INDSTAAL Heavy Industrial Manufacturing Plant"
      />

      <AboutIntroSection />
      <WhoWeAreSection />
      <AboutJourneySection />
      <AboutStatsSection />
      <AboutPillarsSection />
      <CertificatesSection />
    </main>
  );
}