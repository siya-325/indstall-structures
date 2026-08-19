import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MotionWrapper from "@/components/motion/MotionWrapper";

interface AboutSectionProps {
  heading?: string;
  paragraphs?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export default function AboutSection({
  heading = "What started with pre-engineered structures has grown into much more.",
  paragraphs = [
    "What began with a focus on dependable pre-engineered structures has grown into an integrated engineering and manufacturing partner for ambitious industrial projects.",
    "Over the years, INDSTAAL has expanded its capabilities, strengthened its manufacturing infrastructure and delivered hundreds of projects across diverse sectors — building the scale and expertise to take on increasingly complex requirements.",
  ],
  ctaLabel = "Take a closer look at what we do",
  ctaHref = "/about",
  imageSrc = "/industrial-hero.png",
  imageAlt = "INDSTAAL Heavy Industrial Manufacturing & Engineering Plant",
}: AboutSectionProps) {
  return (
    <section className="w-full bg-white text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-20 sm:py-28">
      <MotionWrapper className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-12 desktop:gap-16 items-center" direction="left">
        {/* Left Column: Content (5 out of 12 columns) */}
        <div className="laptop:col-span-5 space-y-3.5 desktop:space-y-4 flex flex-col justify-center">
          <h2 className="text-2xl sm:text-3xl laptop:text-[26px] desktop:text-[34px] font-light text-[#292C2D] tracking-tight leading-snug font-sans">
            {heading}
          </h2>

          <div className="space-y-3 text-[#414141] font-light text-base sm:text-lg laptop:text-[1rem] desktop:text-[1.1rem] leading-relaxed">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {ctaLabel && ctaHref && (
            <div className="pt-2">
              <Link
                href={ctaHref}
                className="group inline-flex items-center space-x-3 border border-[#292C2D]/30 hover:border-[#292C2D] bg-transparent hover:bg-[#F7F7F5] text-[#292C2D] font-mono text-[0.6rem] sm:text-sm laptop:text-[0.7rem] desktop:text-[0.9rem] tracking-widest uppercase py-3.5 px-7 rounded-full transition-all duration-200"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4 text-[#C99F32] group-hover:translate-x-1.5 transition-transform duration-200" />
              </Link>
            </div>
          )}
        </div>

        {/* Right Column: Large Industrial Image (7 out of 12 columns) */}
        <div className="laptop:col-span-7 relative w-full aspect-[612.25/345.27] rounded-md overflow-hidden group shadow-sm">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
        </div>
      </MotionWrapper>
    </section>
  );
}
