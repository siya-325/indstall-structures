import Hero from "@/components/shared/Hero";
import StatsSection from "@/components/UI/StatsSection";
import AboutSection from "@/components/UI/AboutSection";
import SolutionsSection from "@/components/UI/SolutionsSection";
import SectorsSection from "@/components/UI/SectorsSection";
import ScaleCapabilitySection from "@/components/UI/ScaleCapabilitySection";
import ProcessWorkflowSection from "@/components/UI/ProcessWorkflowSection";
import InfraMarqueeSection from "@/components/UI/InfraMarqueeSection";
import HomeProjectsSection from "@/components/UI/HomeProjectsSection";
import BlogSection from "@/components/UI/BlogSection";

export default function Home() {
  return (
    <main className="w-full bg-white">
      <Hero />
      <AboutSection />
      <SolutionsSection />
      <SectorsSection />
      <ScaleCapabilitySection />
      <InfraMarqueeSection />
      <StatsSection />
      <HomeProjectsSection />
      <ProcessWorkflowSection />
      <BlogSection />
    </main>
  );
}
