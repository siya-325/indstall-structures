import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import GirderIntroSection from "@/components/UI/ProductsComponents/GirderIntroSection";
import GirderFeatureSections from "@/components/UI/ProductsComponents/GirderFeatureSections";
import GirderClosingStatementSection from "@/components/UI/ProductsComponents/GirderClosingStatementSection";
import GirderSubNav from "@/components/UI/ProductsComponents/GirderSubNav";
import GirderSpecificationsSection from "@/components/UI/ProductsComponents/GirderSpecificationsSection";
import ContactSection from "@/components/UI/ContactSection";

export const metadata: Metadata = {
  title: "Steel Girder Manufacturer & Heavy Bridge Engineering | INDSTAAL",
  description:
    "Indstaal provides high-strength steel girders & bridge deck systems for railways, highways, and infrastructure across India. Engineered for heavy load capacities and longevity.",
};

export default function SteelGirderPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. Page Hero Component */}
      <PageHero
        breadcrumbs={[{ label: "PRODUCTS", href: "/products/peb" }]}
        title="STEEL GIRDERS"
        imageSrc="/products/steel-girder/steel-girder-hero-cinematic.jpg"
        titleClassName="text-3xl sm:text-5xl laptop:text-6xl desktop:text-7xl font-light"
      />

      {/* 2. Intro Section */}
      <GirderIntroSection />

      {/* 3. Feature Sections (Steel Girder Bridge in India & What is a Steel Girder Bridge?) */}
      <GirderFeatureSections />

      {/* 4. Closing Statement Intro Section */}
      <GirderClosingStatementSection />

      {/* 5. Specification Sub-Navigation Bar */}
      <GirderSubNav />

      {/* 6. Specification Sections (Benefits, Bridge Types, Construction Process) */}
      <GirderSpecificationsSection />
    </main>
  );
}