import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import AboutIntroSection from "@/components/UI/AboutIntroSection";
import ProjectsSection from "@/components/UI/ProjectsSection";

export const metadata: Metadata = {
  title: "Our Projects | Case Studies of PEB Excellence",
  description:
    "Explore INDSTAAL's portfolio of pre-engineered buildings, heavy industrial plants, and structural steel developments across India and worldwide.",
};

export default function ProjectsPage() {
  return (
    <main className="w-full bg-white">
      {/* 1. Page Hero Section */}
      <PageHero
        title="Projects"
        imageSrc="/industrial-hero.png"
        imageAlt="INDSTAAL Industrial & PEB Projects Portfolio"
      />

      {/* 2. Intro Section (Structure Matching About Intro Section) */}
      <AboutIntroSection
        heading="We take pride in building structures that drive industry forward."
        paragraph="From massive manufacturing plants to heavy logistics hubs and specialty facilities, INDSTAAL has delivered over 450+ high-precision steel building projects. Explore our featured case studies below, highlighting our engineering versatility, fabrication capacity, and commitment to structural excellence."
      />

      {/* 3. Main Filterable Projects Gallery Section */}
      <ProjectsSection />
    </main>
  );
}
