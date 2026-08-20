"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface MilestoneData {
  id: string;
  year: string;
  dateTag: string;
  title: string;
  p1: string;
  p2?: string;
  primaryImage: string;
  secondaryImage?: string;
  imageAlt: string;
}

const milestoneList: MilestoneData[] = [
  {
    id: "m-2014",
    year: "2014",
    dateTag: "JANUARY 2014",
    title: "Inception & Core Fabrication Operations",
    p1: "INDSTAAL commenced operations in Morbi with a singular vision: bringing high-precision steel fabrication and engineered structural solutions to India's rapidly expanding industrial sector.",
    p2: "High-strength structural steel components and engineered PEB frameworks manufactured at our inaugural facility helped establish foundational partnerships, demonstrating our commitment to quality and engineering precision.",
    primaryImage: "/scale-capability.png",
    secondaryImage: "/process-design.png",
    imageAlt: "INDSTAAL Heavy Steel Fabrication Facility 2014",
  },
  {
    id: "m-2019",
    year: "2019",
    dateTag: "MARCH 2019",
    title: "Scaling Capacity & Heavy PEB Engineering",
    p1: "Expanded manufacturing infrastructure to over 25,000 SQ.MT, upgrading shop floor automation with CNC beam processing lines, submerged arc welding (SAW), and heavy crane logistics.",
    p2: "Partnered with landmark corporate industrial leaders including Polycab India, Johnson Controls, and Iscon Balaji Foods for complex multi-tier pre-engineered building frameworks.",
    primaryImage: "/peb-showcase.png",
    secondaryImage: "/process-engineering.png",
    imageAlt: "INDSTAAL Heavy PEB Expansion 2019",
  },
  {
    id: "m-2024-25",
    year: "2024–25",
    dateTag: "DECEMBER 2024",
    title: "National Infrastructure & Railway Bridge Girders",
    p1: "Achieved RDSO approved vendor status for heavy steel bridge girders for Indian Railways and national highway infrastructure projects across India.",
    p2: "Pioneered precision-engineered heavy section girders up to 45-meter spans with zero-defect NDT quality benchmarks and automated submerged arc welding.",
    primaryImage: "/bridge-girder.png",
    secondaryImage: "/process-quality.png",
    imageAlt: "INDSTAAL RDSO Railway Bridge Girder 2024-25",
  },
  {
    id: "m-2025",
    year: "2025",
    dateTag: "FUTURE 2025",
    title: "Pioneering Sustainable Heavy Steel Engineering",
    p1: "Setting new benchmarks in green manufacturing, carbon reduction in steel fabrication, and high-efficiency pre-engineered building frameworks.",
    p2: "Driving the future of sustainable industrial construction across Western India and empowering the next generation of smart manufacturing hubs.",
    primaryImage: "/structural-steel.png",
    secondaryImage: "/process-delivery.png",
    imageAlt: "INDSTAAL Sustainable Steel Engineering 2025",
  },
];

const fullIntroHeading =
  "Since 2014, Indstaal has grown from a bold vision into a trusted name in the steel and pre-engineered building industry. Our journey reflects years of growth, innovation and progress — from our beginnings in Morbi to expanding our capabilities, strengthening our presence across India, and delivering reliable steel solutions that create lasting value for businesses, industries, and the infrastructure shaping India’s future.";

export default function AboutJourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const yearsTrackRef = useRef<HTMLDivElement>(null);
  const [showSkipBtn, setShowSkipBtn] = useState(false);

  // GSAP ScrollTrigger Pinned Animation: Text fill on scroll followed by horizontal film scroll
  useGSAP(
    () => {
      if (!containerRef.current || !trackRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const track = trackRef.current!;
        const totalHorizontalScroll = track.scrollWidth - window.innerWidth;

        // Master timeline tied to vertical scroll pinning
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            pin: true,
            scrub: 0.8,
            start: "top top",
            end: () => `+=${totalHorizontalScroll + 1800}`,
            invalidateOnRefresh: true,
            onUpdate: () => {
              // Instant discrete toggle out of the blue at exact frame matching screenshot (2014 vertical text at ~30% from left edge)
              const currentX = Math.abs(gsap.getProperty(track, "x") as number);
              setShowSkipBtn(currentX >= window.innerWidth * 0.68);
            },
          },
        });

        // Phase 1: Fill intro paragraph text words from light grey to dark graphite
        tl.to(".intro-word-fill", {
          color: "#292C2D",
          stagger: 0.05,
          ease: "none",
          duration: 3,
        });

        // Brief hold pause after text fill completes
        tl.to({}, { duration: 0.5 });

        // Phase 2: Translate horizontal track to left
        tl.to(track, {
          x: -totalHorizontalScroll,
          ease: "none",
          duration: 10,
        });

        // Parallax background years layer
        if (yearsTrackRef.current) {
          tl.to(
            yearsTrackRef.current,
            {
              x: -totalHorizontalScroll * 0.65,
              ease: "none",
              duration: 10,
            },
            "<"
          );
        }

        return () => {
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative w-full bg-white text-[#292C2D]">
      {/* ================================================== */}
      {/* DESKTOP & TABLET: CONTINUOUS FILM CANVAS           */}
      {/* ================================================== */}
      <div className="hidden md:block h-screen w-full sticky top-0 overflow-hidden bg-white">
        {/* Parallax Oversized Background Years Track Layer */}
        <div
          ref={yearsTrackRef}
          className="absolute inset-0 z-0 flex flex-nowrap items-center w-max pointer-events-none select-none opacity-[0.05] font-mono text-[220px] laptop:text-[340px] font-light leading-none text-[#292C2D]"
        >
          <div className="w-[1000px] shrink-0" />
          <div className="w-[1450px] shrink-0 pl-10">2014</div>
          <div className="w-[1450px] shrink-0 pl-10">2019</div>
          <div className="w-[1450px] shrink-0 pl-10">2024-25</div>
          <div className="w-[1450px] shrink-0 pl-10">2025</div>
        </div>

        {/* Main Continuous Canvas Track */}
        <div
          ref={trackRef}
          className="relative z-10 flex flex-nowrap items-center h-full w-max will-change-transform"
        >
          {/* Timeline Axis Line starting at 2014 black dot (left-[100vw]) */}
          <div className="absolute bottom-14 left-[100vw] right-0 h-[1px] bg-[#292C2D]/25 z-20 pointer-events-none" />

          {/* ================================================== */}
          {/* OPENING INTRODUCTORY SCENE (TEXT FILL ONLY, NO LINE) */}
          {/* ================================================== */}
          <section className="w-screen shrink-0 h-full flex flex-col justify-center px-10 laptop:px-20 border-r border-[#292C2D]/10 bg-white relative">
            <div className="max-w-4xl mx-auto text-left">
              {/* Full Intro Copy as a Single Editorial Heading with Word-by-Word Fill on Scroll */}
              <h2 className="text-base sm:text-xl laptop:text-3xl font-light leading-snug font-sans">
                {fullIntroHeading.split(" ").map((word, i) => (
                  <span
                    key={`word-${i}`}
                    className="intro-word-fill text-[#292C2D]/20 inline-block mr-[0.28em]"
                  >
                    {word}
                  </span>
                ))}
              </h2>
            </div>

            {/* Bottom-Left Scroll Instruction matching ArcelorMittal Screenshot */}
            <div className="absolute bottom-10 left-12 laptop:left-16 flex items-center space-x-4 font-mono text-xs text-[#292C2D]/70 tracking-widest uppercase">
              <div className="w-12 h-[1px] bg-[#292C2D]/30" />
              <span>SCROLL TO EXPLORE →</span>
            </div>
          </section>

          {/* ================================================== */}
          {/* CHAPTER 1 — 2014: INCEPTION & FOUNDATION          */}
          {/* ================================================== */}
          <section className="w-[125vw] laptop:w-[1450px] shrink-0 h-full flex items-center px-10 laptop:px-20 relative border-r border-[#292C2D]/10 bg-white">
            {/* Left Vertical Year Marker with Black Dot ON the line */}
            <div className="flex flex-col justify-end h-[65%] pr-6 laptop:pr-10 border-r border-[#292C2D]/10 relative">
              <span className="font-mono text-[#C99F32] font-semibold text-[90px] laptop:text-[140px] leading-none tracking-tighter select-none -rotate-90 origin-bottom-left translate-y-12">
                2014
              </span>
              {/* Black Dot centered directly ON the timeline line origin */}
              <div className="absolute -bottom-8 -right-2 w-3.5 h-3.5 rounded-full bg-[#292C2D] border-2 border-white shadow-sm z-30" />
            </div>

            {/* Middle Content Column */}
            <div className="max-w-xl space-y-6 px-8 laptop:px-14">
              <span className="font-mono text-xs laptop:text-sm tracking-widest text-[#C99F32] uppercase font-semibold block">
                JANUARY 2014
              </span>

              <h3 className="text-3xl laptop:text-4xl desktop:text-[46px] font-light text-[#292C2D] tracking-tight leading-[1.15] font-sans">
                Inception & Core Fabrication Operations
              </h3>

              <p className="text-base laptop:text-lg text-[#414141] font-light leading-relaxed">
                INDSTAAL commenced operations in Morbi with a singular vision: bringing high-precision steel fabrication and engineered structural solutions to India&apos;s rapidly expanding industrial sector.
              </p>

              <p className="text-base laptop:text-lg text-[#414141] font-light leading-relaxed">
                High-strength structural steel components and engineered PEB frameworks manufactured at our inaugural facility helped establish foundational partnerships, demonstrating our commitment to quality and engineering precision.
              </p>
            </div>

            {/* Right Column: Tall Asymmetric Layered Photography */}
            <div className="relative pl-6 laptop:pl-12 flex-1 flex items-center justify-start">
              {/* Dominant Main Tall Photograph */}
              <div className="relative w-[360px] laptop:w-[440px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-[#292C2D]/5 border border-[#292C2D]/10 z-10">
                <Image
                  src="/scale-capability.png"
                  alt="INDSTAAL Heavy Steel Fabrication 2014"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="440px"
                />
              </div>

              {/* Secondary Overlapping Photograph */}
              <div className="absolute -bottom-8 -left-12 laptop:-left-20 w-[260px] laptop:w-[320px] aspect-[4/3] rounded-xl overflow-hidden shadow-2xl border-4 border-white z-20 hidden laptop:block">
                <Image
                  src="/process-design.png"
                  alt="3D Structural Engineering 2014"
                  fill
                  className="object-cover"
                  sizes="320px"
                />
              </div>
            </div>
          </section>

          {/* ================================================== */}
          {/* CHAPTER 2 — 2019: INFRASTRUCTURE & EXPANSION       */}
          {/* ================================================== */}
          <section className="w-[125vw] laptop:w-[1450px] shrink-0 h-full flex items-center px-10 laptop:px-20 relative border-r border-[#292C2D]/10 bg-[#F7F7F5]">
            {/* Left Vertical Year Marker */}
            <div className="flex flex-col justify-end h-[65%] pr-6 laptop:pr-10 border-r border-[#292C2D]/10 relative">
              <span className="font-mono text-[#C99F32] font-semibold text-[90px] laptop:text-[140px] leading-none tracking-tighter select-none -rotate-90 origin-bottom-left translate-y-12">
                2019
              </span>
              <div className="absolute -bottom-8 -right-2 w-3.5 h-3.5 rounded-full bg-[#292C2D] border-2 border-white shadow-sm z-30" />
            </div>

            {/* Middle Content Column */}
            <div className="max-w-xl space-y-6 px-8 laptop:px-14">
              <span className="font-mono text-xs laptop:text-sm tracking-widest text-[#C99F32] uppercase font-semibold block">
                MARCH 2019
              </span>

              <h3 className="text-3xl laptop:text-4xl desktop:text-[46px] font-light text-[#292C2D] tracking-tight leading-[1.15] font-sans">
                Scaling Capacity & Heavy PEB Engineering
              </h3>

              <p className="text-base laptop:text-lg text-[#414141] font-light leading-relaxed">
                Expanded manufacturing infrastructure to over 25,000 SQ.MT, upgrading shop floor automation with CNC beam processing lines, submerged arc welding (SAW), and heavy crane logistics.
              </p>

              <p className="text-base laptop:text-lg text-[#414141] font-light leading-relaxed">
                Partnered with landmark corporate industrial leaders including Polycab India, Johnson Controls, and Iscon Balaji Foods for complex multi-tier pre-engineered building frameworks.
              </p>
            </div>

            {/* Right Column: Tall Asymmetric Layered Photography */}
            <div className="relative pl-6 laptop:pl-12 flex-1 flex items-center justify-start">
              <div className="relative w-[360px] laptop:w-[440px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-[#292C2D]/5 border border-[#292C2D]/10 z-10">
                <Image
                  src="/peb-showcase.png"
                  alt="INDSTAAL Heavy PEB Expansion 2019"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="440px"
                />
              </div>

              <div className="absolute -bottom-8 -left-12 laptop:-left-20 w-[260px] laptop:w-[320px] aspect-[4/3] rounded-xl overflow-hidden shadow-2xl border-4 border-white z-20 hidden laptop:block">
                <Image
                  src="/process-engineering.png"
                  alt="CNC Processing Line 2019"
                  fill
                  className="object-cover"
                  sizes="320px"
                />
              </div>
            </div>
          </section>

          {/* ================================================== */}
          {/* CHAPTER 3 — 2024–25: RDSO & INFRASTRUCTURE        */}
          {/* ================================================== */}
          <section className="w-[125vw] laptop:w-[1450px] shrink-0 h-full flex items-center px-10 laptop:px-20 relative border-r border-[#292C2D]/10 bg-white">
            {/* Left Vertical Year Marker */}
            <div className="flex flex-col justify-end h-[65%] pr-6 laptop:pr-10 border-r border-[#292C2D]/10 relative">
              <span className="font-mono text-[#C99F32] font-semibold text-[70px] laptop:text-[110px] leading-none tracking-tighter select-none -rotate-90 origin-bottom-left translate-y-12">
                2024-25
              </span>
              <div className="absolute -bottom-8 -right-2 w-3.5 h-3.5 rounded-full bg-[#292C2D] border-2 border-white shadow-sm z-30" />
            </div>

            {/* Middle Content Column */}
            <div className="max-w-xl space-y-6 px-8 laptop:px-14">
              <span className="font-mono text-xs laptop:text-sm tracking-widest text-[#C99F32] uppercase font-semibold block">
                DECEMBER 2024
              </span>

              <h3 className="text-3xl laptop:text-4xl desktop:text-[46px] font-light text-[#292C2D] tracking-tight leading-[1.15] font-sans">
                National Infrastructure & Railway Bridge Girders
              </h3>

              <p className="text-base laptop:text-lg text-[#414141] font-light leading-relaxed">
                Achieved RDSO approved vendor status for heavy steel bridge girders for Indian Railways and national highway infrastructure projects across India.
              </p>

              <p className="text-base laptop:text-lg text-[#414141] font-light leading-relaxed">
                Pioneered precision-engineered heavy section girders up to 45-meter spans with zero-defect NDT quality benchmarks and automated submerged arc welding.
              </p>
            </div>

            {/* Right Column: Tall Asymmetric Layered Photography */}
            <div className="relative pl-6 laptop:pl-12 flex-1 flex items-center justify-start">
              <div className="relative w-[360px] laptop:w-[440px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-[#292C2D]/5 border border-[#292C2D]/10 z-10">
                <Image
                  src="/bridge-girder.png"
                  alt="INDSTAAL RDSO Railway Bridge Girder 2024-25"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="440px"
                />
              </div>

              <div className="absolute -bottom-8 -left-12 laptop:-left-20 w-[260px] laptop:w-[320px] aspect-[4/3] rounded-xl overflow-hidden shadow-2xl border-4 border-white z-20 hidden laptop:block">
                <Image
                  src="/process-quality.png"
                  alt="RDSO Quality Inspection 2024-25"
                  fill
                  className="object-cover"
                  sizes="320px"
                />
              </div>
            </div>
          </section>

          {/* ================================================== */}
          {/* CHAPTER 4 — 2025: NEXT-GEN SUSTAINABLE STEEL       */}
          {/* ================================================== */}
          <section className="w-[125vw] laptop:w-[1450px] shrink-0 h-full flex items-center px-10 laptop:px-20 relative bg-[#F7F7F5]">
            {/* Left Vertical Year Marker */}
            <div className="flex flex-col justify-end h-[65%] pr-6 laptop:pr-10 border-r border-[#292C2D]/10 relative">
              <span className="font-mono text-[#C99F32] font-semibold text-[90px] laptop:text-[140px] leading-none tracking-tighter select-none -rotate-90 origin-bottom-left translate-y-12">
                2025
              </span>
              <div className="absolute -bottom-8 -right-2 w-3.5 h-3.5 rounded-full bg-[#292C2D] border-2 border-white shadow-sm z-30" />
            </div>

            {/* Middle Content Column */}
            <div className="max-w-xl space-y-6 px-8 laptop:px-14">
              <span className="font-mono text-xs laptop:text-sm tracking-widest text-[#C99F32] uppercase font-semibold block">
                FUTURE 2025
              </span>

              <h3 className="text-3xl laptop:text-4xl desktop:text-[46px] font-light text-[#292C2D] tracking-tight leading-[1.15] font-sans">
                Pioneering Sustainable Heavy Steel Engineering
              </h3>

              <p className="text-base laptop:text-lg text-[#414141] font-light leading-relaxed">
                Setting new benchmarks in green manufacturing, carbon reduction in steel fabrication, and high-efficiency pre-engineered building frameworks.
              </p>

              <p className="text-base laptop:text-lg text-[#414141] font-light leading-relaxed">
                Driving the future of sustainable industrial construction across Western India and empowering the next generation of smart manufacturing hubs.
              </p>
            </div>

            {/* Right Column: Tall Asymmetric Layered Photography */}
            <div className="relative pl-6 laptop:pl-12 flex-1 flex items-center justify-start pr-12">
              <div className="relative w-[360px] laptop:w-[440px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-[#292C2D]/5 border border-[#292C2D]/10 z-10">
                <Image
                  src="/structural-steel.png"
                  alt="INDSTAAL Sustainable Steel Engineering 2025"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="440px"
                />
              </div>

              <div className="absolute -bottom-8 -left-12 laptop:-left-20 w-[260px] laptop:w-[320px] aspect-[4/3] rounded-xl overflow-hidden shadow-2xl border-4 border-white z-20 hidden laptop:block">
                <Image
                  src="/process-delivery.png"
                  alt="Site Erection Logistics 2025"
                  fill
                  className="object-cover"
                  sizes="320px"
                />
              </div>
            </div>
          </section>
        </div>

        {/* ================================================== */}
        {/* SKIP TIMELINE & BACK-TO-TOP CONTROLS               */}
        {/* ================================================== */}
        <div className="absolute bottom-6 left-8 right-8 laptop:left-12 laptop:right-12 z-40 flex items-center justify-between pointer-events-auto">
          {/* Skip Timeline Pill Button (Appears OUT OF THE BLUE when Intro is ~75% out of view) */}
          {showSkipBtn ? (
            <button
              onClick={() => {
                if (containerRef.current) {
                  const endY = containerRef.current.offsetTop + containerRef.current.offsetHeight;
                  window.scrollTo({ top: endY, behavior: "smooth" });
                }
              }}
              className="border-2 border-[#292C2D]/30 hover:border-[#292C2D] hover:bg-[#292C2D] hover:text-white bg-white text-[#292C2D] text-xs laptop:text-sm font-mono font-semibold tracking-widest uppercase px-8 py-3.5 rounded-full shadow-md cursor-pointer flex items-center space-x-3 transition-colors duration-150"
            >
              <span>SKIP TIMELINE</span>
              <span className="text-base font-bold">↓</span>
            </button>
          ) : (
            <div />
          )}

          {/* Back to top Circle Button (Enlarged) */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-12 h-12 laptop:w-14 laptop:h-14 rounded-full border-2 border-[#292C2D]/30 hover:border-[#292C2D] hover:bg-[#292C2D] hover:text-white transition-all duration-300 bg-white text-[#292C2D] flex items-center justify-center shadow-md cursor-pointer text-base laptop:text-lg font-bold"
            aria-label="Back to top"
          >
            ↑
          </button>
        </div>
      </div>

      {/* ================================================== */}
      {/* MOBILE: INTENTIONAL VERTICAL STORYTELLING FALLBACK */}
      {/* ================================================== */}
      <div className="block md:hidden py-16 px-6 space-y-16">
        {/* Intro Header */}
        <div className="space-y-4 border-b border-[#292C2D]/15 pb-8">
          <span className="font-mono text-xs tracking-widest text-[#C99F32] uppercase font-semibold">
            INDSTAAL TIMELINE • EST. 2014
          </span>
          <h2 className="text-xl sm:text-2xl font-light text-[#292C2D] leading-snug font-sans">
            {fullIntroHeading}
          </h2>
        </div>

        {/* Stacked Vertical Chapters */}
        <div className="space-y-16">
          {milestoneList.map((m) => (
            <article key={m.id} className="space-y-5 border-b border-[#292C2D]/10 pb-12">
              <div className="space-y-1">
                <span className="font-mono text-xs tracking-widest uppercase text-[#C99F32] font-semibold block">
                  {m.dateTag}
                </span>
                <span className="font-mono text-4xl font-light text-[#292C2D] block">
                  {m.year}
                </span>
              </div>

              <h3 className="text-2xl font-light text-[#292C2D] leading-tight font-sans">
                {m.title}
              </h3>

              <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-[#292C2D]/5 border border-[#292C2D]/10 shadow-lg">
                <Image
                  src={m.primaryImage}
                  alt={m.imageAlt}
                  fill
                  className="object-cover"
                />
              </div>

              <p className="text-sm text-[#414141] font-light leading-relaxed">
                {m.p1}
              </p>

              {m.p2 && (
                <p className="text-sm text-[#414141] font-light leading-relaxed">
                  {m.p2}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
