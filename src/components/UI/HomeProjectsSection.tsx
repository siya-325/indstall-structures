"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import MotionWrapper from "@/components/motion/MotionWrapper";

export interface HomeProjectItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

const homeProjectsData: HomeProjectItem[] = [
  {
    id: "peb-complex",
    category: "PROJECT",
    title: "Pre-Engineered Metal Building Systems",
    subtitle: "Heavy Manufacturing Facility",
    imageSrc: "/peb-showcase.png",
    imageAlt: "INDSTAAL Pre-Engineered Steel Structure Facility",
    href: "/projects",
  },
  {
    id: "railway-girder",
    category: "PROJECT",
    title: "Heavy Span Railway Steel Bridge Girder",
    subtitle: "High-Capacity Rail Span",
    imageSrc: "/bridge-girder.png",
    imageAlt: "INDSTAAL Heavy Steel Railway Bridge Girder Span",
    href: "/projects",
  },
  {
    id: "heavy-industrial-plant",
    category: "PROJECT",
    title: "Heavy Section Structural Steel Plant",
    subtitle: "Industrial Processing Complex",
    imageSrc: "/scale-capability.png",
    imageAlt: "INDSTAAL Heavy Structural Steel Industrial Plant",
    href: "/projects",
  },
  {
    id: "structural-framework",
    category: "PROJECT",
    title: "Multi-Tier Heavy Structural Framework",
    subtitle: "High-Rise Commercial & Industrial Frame",
    imageSrc: "/structural-steel.png",
    imageAlt: "INDSTAAL Multi-Tier Heavy Structural Steel Building",
    href: "/projects",
  },
];

export default function HomeProjectsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? homeProjectsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === homeProjectsData.length - 1 ? 0 : prev + 1));
  };

  const featuredProject = homeProjectsData[currentIndex];
  const sideProject = homeProjectsData[(currentIndex + 1) % homeProjectsData.length];

  return (
    <section className="w-full bg-white text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-12 sm:py-16 laptop:py-20">
      <MotionWrapper className="max-w-8xl w-full space-y-6 sm:space-y-8" direction="up">
        {/* Section Header */}
        <div className="flex flex-row items-center justify-between gap-4">
          <h2 className="text-xl sm:text-2xl laptop:text-3xl desktop:text-4xl font-light text-[#292C2D] tracking-tight font-sans uppercase">
            Some of the work we&apos;ve delivered.
          </h2>

          {/* DESKTOP ONLY: VIEW ALL button at Top-Right */}
          <Link
            href="/projects"
            className="hidden laptop:inline-flex items-center space-x-2 border border-[#292C2D]/30 hover:border-[#292C2D] bg-transparent hover:bg-[#F7F7F5] text-[#292C2D] font-mono text-xs laptop:text-sm tracking-widest uppercase py-2.5 px-6 rounded-md transition-all duration-200 shrink-0 font-semibold"
          >
            <span>VIEW ALL</span>
            <svg
              className="w-4 h-4 text-[#292C2D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </Link>
        </div>

        {/* Interarch Editorial Showcase Grid */}
        <div className="grid grid-cols-1 laptop:grid-cols-12 gap-6 laptop:gap-8 items-stretch">
          {/* Main Featured Card */}
          <Link
            href={featuredProject.href}
            className="col-span-1 laptop:col-span-8 group relative w-full aspect-[16/10] sm:aspect-[16/9] laptop:aspect-auto laptop:h-[380px] rounded-xl overflow-hidden bg-[#292C2D]/5 block"
          >
            <Image
              src={featuredProject.imageSrc}
              alt={featuredProject.imageAlt}
              fill
              className="object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              sizes="(max-width: 1024px) 100vw, 66vw"
              priority
            />

            {/* Inset White Cutout Box (TITLE ONLY) */}
            <div className="absolute bottom-0 right-0 bg-white rounded-tl-[20px] sm:rounded-tl-[28px] p-3.5 sm:p-5 laptop:p-6 max-w-[210px] sm:max-w-[280px] laptop:max-w-sm z-10">
              <h3 className="text-xs sm:text-base laptop:text-xl desktop:text-2xl font-light text-[#292C2D] leading-tight font-sans uppercase line-clamp-2">
                {featuredProject.title}
              </h3>
            </div>
          </Link>

          {/* Right Side Preview Card (Desktop: Navigation Buttons Overlay on Bottom-Right of Image) */}
          <div className="hidden laptop:block laptop:col-span-4 group relative w-full laptop:h-[380px] rounded-l-xl rounded-r-none overflow-hidden bg-[#292C2D]/5">
            <Link href={sideProject.href} className="absolute inset-0 block">
              <Image
                src={sideProject.imageSrc}
                alt={sideProject.imageAlt}
                fill
                className="object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                sizes="33vw"
              />
            </Link>

            {/* DESKTOP ONLY: Navigation Arrow Buttons Overlay on Bottom-Right of Preview Photo */}
            <div className="absolute bottom-4 right-4 z-20 flex items-center space-x-2.5">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Previous project"
                className="w-10 h-10 rounded-full border border-[#292C2D]/20 bg-white/90 text-[#292C2D] backdrop-blur-md flex items-center justify-center hover:bg-[#292C2D] hover:text-white hover:border-[#292C2D] transition-all duration-200 shadow-md cursor-pointer focus:outline-none"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Next project"
                className="w-10 h-10 rounded-full border border-[#292C2D]/20 bg-white/90 text-[#292C2D] backdrop-blur-md flex items-center justify-center hover:bg-[#292C2D] hover:text-white hover:border-[#292C2D] transition-all duration-200 shadow-md cursor-pointer focus:outline-none"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET ONLY: Nav Arrows at Bottom-Left & VIEW ALL at Bottom-Right */}
        <div className="flex laptop:hidden items-center justify-between pt-1">
          {/* Bottom Left Nav Arrows */}
          <div className="flex items-center space-x-2.5">
            <button
              onClick={handlePrev}
              aria-label="Previous project"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#292C2D]/30 flex items-center justify-center text-[#292C2D] hover:border-[#292C2D] hover:bg-[#F7F7F5] transition-all cursor-pointer focus:outline-none"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              aria-label="Next project"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#292C2D]/30 flex items-center justify-center text-[#292C2D] hover:border-[#292C2D] hover:bg-[#F7F7F5] transition-all cursor-pointer focus:outline-none"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Bottom Right VIEW ALL Button */}
          <Link
            href="/projects"
            className="inline-flex items-center space-x-1.5 border border-[#292C2D]/30 hover:border-[#292C2D] bg-transparent text-[#292C2D] font-mono text-[11px] sm:text-xs tracking-widest uppercase py-2 px-4 rounded-md transition-all duration-200 font-semibold"
          >
            <span>VIEW ALL</span>
            <svg
              className="w-3.5 h-3.5 text-[#292C2D]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </Link>
        </div>
      </MotionWrapper>
    </section>
  );
}
