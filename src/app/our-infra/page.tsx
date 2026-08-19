import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import InfraFacilitiesSection from "@/components/UI/InfraFacilitiesSection";
import InfraUnitsSection from "@/components/UI/InfraUnitsSection";
import InfraGallerySection from "@/components/UI/InfraGallerySection";

export const metadata: Metadata = {
  title: "PEB Shed Manufacturer & Infrastructure | INDSTAAL Manufacturing Plants",
  description:
    "Explore INDSTAAL's advanced manufacturing units PRE STEEL LLP Unit 1 (Sachana, Ahmedabad) and Unit 2 (Kadi, Gujarat) powering PEB shed production and heavy structural steel fabrication.",
};

export default function OurInfraPage() {
  return (
    <main className="w-full bg-white">
      <PageHero
        title="Our Infrastructure"
        imageSrc="/industrial-hero.png"
        imageAlt="INDSTAAL Manufacturing Infrastructure"
      />
      <InfraFacilitiesSection />
      <InfraUnitsSection />
      <InfraGallerySection />
    </main>
  );
}