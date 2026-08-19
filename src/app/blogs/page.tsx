import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import BlogsSection from "@/components/UI/BlogsSection";

export const metadata: Metadata = {
  title: "Blogs | Steel Engineering & Industrial Construction Insights",
  description:
    "Browse Indstaal's blog articles on Pre-Engineered Buildings (PEB), heavy structural steel fabrication, warehousing solutions, and industrial engineering trends.",
};

export default function BlogsAliasPage() {
  return (
    <main className="w-full bg-white">
      <PageHero
        title="Blogs"
        imageSrc="/industrial-hero.png"
        imageAlt="INDSTAAL Blogs & Steel Engineering Insights"
      />
      <BlogsSection />
    </main>
  );
}
