import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import CSRSection from "@/components/UI/CSRSection";

export const metadata: Metadata = {
  title: "CSR | SWARA Initiative",
  description:
    "Discover INDSTAAL's Corporate Social Responsibility and the SWARA initiative empowering girl children, local communities, and sustainable growth.",
};

export default function CSRPage() {
  return (
    <main className="w-full bg-white">
      <PageHero
        title="Social Responsibility & Purpose"
        subtitle="Building structures is what we do. Building a better future is why we do it."
        imageSrc="/csr/csr-hero.webp"
        imageAlt="INDSTAAL Corporate Social Responsibility and Community Growth"
      />

      <CSRSection />
    </main>
  );
}