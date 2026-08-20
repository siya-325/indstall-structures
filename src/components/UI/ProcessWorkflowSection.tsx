"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MotionWrapper from "@/components/motion/MotionWrapper";

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const processStages: ProcessStage[] = [
  {
    step: "01",
    title: "Design",
    description: "Collaborative architectural and structural planning, establishing precise load parameters, spatial optimization, and customized building specifications.",
    imageSrc: "/process-design.png",
    imageAlt: "INDSTAAL 3D BIM Structural Steel Design & Planning",
  },
  {
    step: "02",
    title: "Engineering",
    description: "Advanced FEA structural calculations, connection modeling, and RDSO / IS code compliance validation for total structural integrity.",
    imageSrc: "/process-engineering.png",
    imageAlt: "INDSTAAL Advanced Structural Steel Engineering & Testing",
  },
  {
    step: "03",
    title: "Fabrication",
    description: "Automated CNC beam processing, robotic plasma cutting, submerged arc welding, and heavy section girder assembly in state-of-the-art facility.",
    imageSrc: "/process-fabrication.png",
    imageAlt: "INDSTAAL Heavy Steel Girder Fabrication & Welding",
  },
  {
    step: "04",
    title: "Quality",
    description: "Rigorous non-destructive testing (NDT), ultrasonic flaw detection, magnetic particle inspection, and surface coating thickness verification.",
    imageSrc: "/process-quality.png",
    imageAlt: "INDSTAAL Non-Destructive Testing & NDT Quality Inspection",
  },
  {
    step: "05",
    title: "Delivery",
    description: "Just-in-time site logistics and heavy crane erection supervision ensuring fast, safe, and faultless structural commissioning on schedule.",
    imageSrc: "/process-delivery.png",
    imageAlt: "INDSTAAL Site Logistics & Structural Crane Erection",
  },
];

export default function ProcessWorkflowSection() {
  const [activeStage, setActiveStage] = useState(0);
  const currentStage = processStages[activeStage];

  const handlePrev = () => {
    setActiveStage((prev) => (prev === 0 ? processStages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveStage((prev) => (prev === processStages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="w-full bg-[#F7F7F5] text-[#292C2D] flex items-center justify-center px-3.5 sm:px-8 laptop:px-12 py-16 sm:py-24">
      <MotionWrapper className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-12 desktop:gap-16 items-center">
        {/* Image Showcase (order-2 on mobile/tablet, left 7 cols on desktop) */}
        <div className="order-2 laptop:order-1 laptop:col-span-7 relative w-full aspect-[612.25/345.27] rounded-md overflow-hidden shadow-sm bg-[#292C2D]/5 group">
          {processStages.map((stage, idx) => (
            <div
              key={stage.step}
              className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                activeStage === idx ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={stage.imageSrc}
                alt={stage.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
                priority={idx === 0}
              />
            </div>
          ))}

          {/* Left Arrow Navigation Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Stage"
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white text-[#292C2D] flex items-center justify-center backdrop-blur-xs border border-[#292C2D]/15 transition-all duration-200 cursor-pointer shadow-md active:scale-95"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-[#292C2D]" />
          </button>

          {/* Right Arrow Navigation Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Stage"
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white text-[#292C2D] flex items-center justify-center backdrop-blur-xs border border-[#292C2D]/15 transition-all duration-200 cursor-pointer shadow-md active:scale-95"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-[#292C2D]" />
          </button>
        </div>

        {/* Section Header & 5-Step Process Tabs (order-1 on mobile/tablet, right 5 cols on desktop) */}
        <div className="order-1 laptop:order-2 laptop:col-span-5 space-y-5 desktop:space-y-6 flex flex-col justify-center">
          {/* Section Header */}
          <div className="space-y-2 sm:space-y-3">
            <h2 className="text-2xl sm:text-3xl laptop:text-[26px] desktop:text-[34px] font-light text-[#292C2D] tracking-tight leading-snug font-sans">
              From the first idea to the finished structure.
            </h2>
            <p className="text-base sm:text-lg laptop:text-[1rem] desktop:text-[1.1rem] font-light text-[#414141] leading-relaxed">
              Every project moves through a defined process engineered for precision, compliance, and flawless execution.
            </p>
          </div>

          {/* 5-Step Process Tabs (01 Design, 02 Engineering, 03 Fabrication, 04 Quality, 05 Delivery) */}
          <div className="space-y-3 pt-1">
            <div className="grid grid-cols-5 gap-0.5 sm:gap-2 pb-2">
              {processStages.map((stage, idx) => {
                const isActive = activeStage === idx;
                return (
                  <button
                    key={stage.step}
                    onClick={() => setActiveStage(idx)}
                    className="text-left group flex flex-col justify-between py-1 transition-all focus:outline-none cursor-pointer overflow-hidden"
                  >
                    <span
                      className={`font-mono text-xs min-[360px]:text-sm sm:text-base laptop:text-base desktop:text-lg tracking-wider sm:tracking-widest font-semibold transition-colors ${
                        isActive ? "text-[#C99F32]" : "text-[#707070] group-hover:text-[#292C2D]"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <h3
                      className={`text-[0.625rem] min-[360px]:text-[0.7rem] min-[420px]:text-xs sm:text-base laptop:text-[0.85rem] desktop:text-[1rem] font-light tracking-tighter min-[380px]:tracking-tight transition-colors ${
                        isActive ? "text-[#292C2D] font-medium" : "text-[#5B5B5B] group-hover:text-[#292C2D]"
                      }`}
                    >
                      {stage.title}
                    </h3>
                  </button>
                );
              })}
            </div>

            {/* Stage Description Bar */}
            <div className="pt-1">
              <p className="text-base sm:text-lg laptop:text-[1rem] desktop:text-[1.1rem] font-light text-[#414141] leading-relaxed transition-all duration-300 min-h-[3.5rem] flex items-center">
                {currentStage.description}
              </p>
            </div>
          </div>
        </div>
      </MotionWrapper>
    </section>
  );
}
