import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MotionWrapper from "@/components/motion/MotionWrapper";

export interface SolutionCardItem {
  id: string;
  title: string;
  ctaText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const solutionCards: SolutionCardItem[] = [
  {
    id: "peb",
    title: "Pre-Engineered Buildings",
    ctaText: "See our PEB solutions",
    href: "/products/peb",
    imageSrc: "/peb-showcase.png",
    imageAlt: "INDSTAAL Pre-Engineered Steel Building Showcase",
  },
  {
    id: "bridge-girder",
    title: "Heavy Steel Bridge Girders",
    ctaText: "See our bridge girder work",
    href: "/products/steel-girder",
    imageSrc: "/bridge-girder.png",
    imageAlt: "INDSTAAL Heavy Steel Bridge Girder Fabrication",
  },
  {
    id: "structural-steel",
    title: "Structural Steel Fabrication",
    ctaText: "See our fabrication capabilities",
    href: "/products/steel-fabrication",
    imageSrc: "/structural-steel.png",
    imageAlt: "INDSTAAL Complex Structural Steel Framing & Fabrication",
  },
];

export default function SolutionsSection() {
  return (
    <section className="w-full bg-[#F7F7F5] text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 pt-20 sm:pt-28 pb-10 sm:pb-14">
      <MotionWrapper className="max-w-8xl w-full space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl space-y-3 desktop:space-y-4">
          <h2 className="text-3xl sm:text-4xl laptop:text-4xl desktop:text-5xl font-light text-[#292C2D] tracking-tight leading-snug font-sans">
            We build more than just steel structures.
          </h2>
          <p className="text-base sm:text-lg laptop:text-lg desktop:text-xl font-light text-[#414141] leading-relaxed">
            From pre-engineered buildings to heavy steel bridge girders and structural steel fabrication, we deliver engineered solutions for demanding projects.
          </p>
        </div>

        {/* 3-Card Interactive Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 laptop:grid-cols-3 gap-6 sm:gap-8">
          {solutionCards.map((item) => (
            <div
              key={item.id}
              className="motion-item-target group relative w-full aspect-[4/3] rounded-md overflow-hidden shadow-sm"
            >
              {/* Industrial Photograph */}
              <Image
                src={item.imageSrc}
                alt={item.imageAlt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent transition-opacity duration-300" />

              {/* Card Link & Hover Content Container */}
              <Link
                href={item.href}
                className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end text-white z-10"
              >
                <div className="space-y-1 sm:space-y-2">
                  <h3 className="text-xl sm:text-2xl laptop:text-xl desktop:text-3xl font-light text-white tracking-tight leading-tight">
                    {item.title}
                  </h3>

                  {/* Explore Button */}
                  <div className="grid grid-rows-[1fr] opacity-100 laptop:grid-rows-[0fr] laptop:opacity-0 laptop:group-hover:grid-rows-[1fr] laptop:group-hover:opacity-100 transition-all duration-300 ease-out">
                    <div className="overflow-hidden pt-1.5 laptop:pt-0 laptop:group-hover:pt-2">
                      <span className="group/btn inline-flex items-center space-x-2 sm:space-x-2.5 font-mono text-[11px] sm:text-xs laptop:text-sm tracking-wider sm:tracking-widest uppercase text-white/90 hover:text-white">
                        <span className="border-b border-white/60 group-hover/btn:border-white pb-0.5 transition-colors">
                          {item.ctaText}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white group-hover/btn:translate-x-1.5 transition-transform duration-200" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </MotionWrapper>
    </section>
  );
}
