import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import ContactSection from "@/components/UI/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us | Top PEB & Steel Fabrication Company in Ahmedabad",
  description:
    "Get in touch with Indstaal. Request a free quote or consultation for your pre-engineered building (PEB) or structural steel fabrication project.",
};

export default function ContactPage() {
  return (
    <main className="w-full bg-white">
      <PageHero
        title="Contact Us"
        imageSrc="/industrial-hero.png"
        imageAlt="Contact INDSTAAL Steel Engineering"
      />
      <ContactSection />
    </main>
  );
}