import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import PEBSubNav from "@/components/UI/ProductsComponents/PEBSubNav";
import PEBIntroSection from "@/components/UI/ProductsComponents/PEBIntroSection";
import PEBFeatureSections from "@/components/UI/ProductsComponents/PEBFeatureSections";
import PEBSpecificationsSection from "@/components/UI/ProductsComponents/PEBSpecificationsSection";
import PEBBenefitsSection from "@/components/UI/ProductsComponents/PEBBenefitsSection";
import PEBWhyChooseSection from "@/components/UI/ProductsComponents/PEBWhyChooseSection";

export const metadata: Metadata = {
  title: "Pre-Engineered Buildings (PEB) Manufacturer in India | INDSTAAL",
  description:
    "Indstaal Infrastructure is India's leading PEB manufacturer delivering turnkey pre-engineered buildings, industrial warehouses, standard frame types, accessories, and cladding systems.",
  keywords: [
    "PEB Manufacturer",
    "Pre-Engineered Buildings India",
    "Standard Frame Types PEB",
    "PEB Accessories",
    "Roofing and Wall Panels",
    "PEB Warehouse Construction",
    "Turnkey Steel Buildings",
    "Indstaal Infrastructure",
  ],
  alternates: {
    canonical: "https://indstaal.com/products/peb",
  },
  openGraph: {
    title: "Pre-Engineered Buildings (PEB) | INDSTAAL Infrastructure",
    description:
      "Precision-engineered PEB structures, frame configurations, accessories, and custom cladding systems by Indstaal Infrastructure.",
    url: "https://indstaal.com/products/peb",
    siteName: "INDSTAAL Infrastructure",
    images: [
      {
        url: "/products/peb/peb-hero-cinematic.jpg",
        width: 1200,
        height: 630,
        alt: "INDSTAAL Pre-Engineered Building Manufacturing",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function PEBPage() {
  return (
    <main className="w-full bg-white relative">
      {/* Hero Section */}
      <PageHero
        category="PRODUCTS"
        title="PRE-ENGINEERED BUILDINGS (PEB)"
        titleClassName="text-3xl sm:text-5xl laptop:text-6xl desktop:text-7xl font-light text-white tracking-tight font-sans leading-tight"
        imageSrc="/products/peb/peb-hero-cinematic.jpg"
        imageAlt="INDSTAAL Pre-Engineered Building Manufacturing Facility"
      />

      {/* Feature Sections */}
      <PEBFeatureSections />

      {/* Benefits Section */}
      <PEBBenefitsSection />

      {/* Partner Value Section */}
      <PEBWhyChooseSection />

      {/* Conclusion Section (Styled like About Intro) */}
      <PEBIntroSection />

      {/* Sticky Top Scroll-Spy Navigation for Specification Sections */}
      <PEBSubNav />

      {/* Specifications Sections (Frames, Accessories, Roofing & Panels at the End of the Page) */}
      <PEBSpecificationsSection />
    </main>
  );
}