import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import SteelFabricationIntroSection from "@/components/UI/ProductsComponents/SteelFabricationIntroSection";
import SteelFabricationFeatureSections from "@/components/UI/ProductsComponents/SteelFabricationFeatureSections";
import SteelFabricationClosingStatementSection from "@/components/UI/ProductsComponents/SteelFabricationClosingStatementSection";
import SteelFabricationSubNav from "@/components/UI/ProductsComponents/SteelFabricationSubNav";
import SteelFabricationSpecificationsSection from "@/components/UI/ProductsComponents/SteelFabricationSpecificationsSection";

export const metadata: Metadata = {
  title: "Structural Steel Fabrication Manufacturer | INDSTAAL",
  description:
    "Indstaal is India's leading structural steel fabrication company. High-capacity manufacturing, CNC plasma processing, SAW welding, and turnkey heavy steel structures.",
  keywords: [
    "Structural Steel Fabrication",
    "Heavy Steel Fabrication",
    "Steel Fabrication Manufacturer India",
    "Industrial Steel Fabrication",
    "Turnkey Steel Buildings",
    "SAW Welding Steel Beams",
    "Shot Blasting Steel Structures",
    "Indstaal Infrastructure",
  ],
  alternates: {
    canonical: "https://indstaal.com/products/steel-fabrication",
  },
  openGraph: {
    title: "Structural Steel Fabrication Manufacturer | INDSTAAL",
    description:
      "Precision-engineered structural steel fabrication, heavy beam processing, and turnkey steel structures by Indstaal Infrastructure.",
    url: "https://indstaal.com/products/steel-fabrication",
    siteName: "INDSTAAL Infrastructure",
    images: [
      {
        url: "/products/steel-fabrication/steel-fabrication-hero-cinematic.jpg",
        width: 1200,
        height: 630,
        alt: "INDSTAAL Structural Steel Fabrication Manufacturing",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function SteelFabricationPage() {
  return (
    <main className="w-full bg-white relative">
      {/* 1. Page Hero Component */}
      <PageHero
        breadcrumbs={[{ label: "PRODUCTS", href: "/products/peb" }]}
        title="STEEL FABRICATION"
        titleClassName="text-3xl sm:text-5xl laptop:text-6xl desktop:text-7xl font-light text-white tracking-tight font-sans leading-tight"
        imageSrc="/products/steel-fabrication/steel-fabrication-hero-cinematic.jpg"
        imageAlt="INDSTAAL Heavy Structural Steel Fabrication Facility"
      />

      {/* 2. Intro Section */}
      <SteelFabricationIntroSection />

      {/* 3. Feature Sections (Heavy Structural Fabrication & Advanced Machinery) */}
      <SteelFabricationFeatureSections />

      {/* 4. Closing Statement Section */}
      <SteelFabricationClosingStatementSection />

      {/* 5. Section Sub-Navigation */}
      <SteelFabricationSubNav />

      {/* 6. Specifications & Detailed Sections (Why Choose Us, Advantages & Applications) */}
      <SteelFabricationSpecificationsSection />
    </main>
  );
}