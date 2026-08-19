import Image from "next/image";
import MotionWrapper from "@/components/motion/MotionWrapper";

interface WhoWeAreSectionProps {
  eyebrow?: string;
  heading?: string;
  paragraphs?: string[];
  imageSrc?: string;
  imageAlt?: string;
}

export default function WhoWeAreSection({
  heading = "Built around capability. Driven by experience.",
  paragraphs = [
    "INDSTAAL brings engineering, fabrication and project execution together under one roof, allowing us to take a project from technical requirements through manufacturing and execution. Our integrated approach gives us the flexibility to understand the demands of each project, solve for them precisely and deliver structures built for their intended purpose.",
    "This is what has shaped INDSTAAL over the years — not just the structures we have built, but the capability and experience we have built along the way.",
  ],
  imageSrc = "/peb-showcase.png",
  imageAlt = "INDSTAAL Pre-Engineered Steel Building Infrastructure Facility",
}: WhoWeAreSectionProps) {
  return (
    <section className="w-full bg-white text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 pt-6 sm:pt-10 pb-4 sm:pb-6">
      <MotionWrapper
        className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-12 desktop:gap-16 items-center"
        direction="up"
      >
        {/* Left Column: Industrial Image Showcase (7 out of 12 columns) */}
        <div className="laptop:col-span-7 relative w-full aspect-[612.25/345.27] rounded-md overflow-hidden group shadow-sm bg-[#292C2D]/5">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
        </div>

        {/* Right Column: Storytelling Content (5 out of 12 columns) */}
        <div className="laptop:col-span-5 space-y-3.5 desktop:space-y-4 flex flex-col justify-center">
          {/* Section Heading */}
          <h2 className="text-2xl sm:text-3xl laptop:text-3xl desktop:text-4xl font-light text-[#292C2D] tracking-tight leading-snug font-sans">
            {heading}
          </h2>

          {/* Body Paragraphs */}
          <div className="space-y-3 text-[#414141] font-light text-base sm:text-lg laptop:text-[1rem] desktop:text-[1.1rem] leading-relaxed">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </MotionWrapper>
    </section>
  );
}
