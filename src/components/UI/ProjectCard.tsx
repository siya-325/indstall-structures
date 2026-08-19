"use client";

import { useState } from "react";
import Image from "next/image";
import { ProjectItem } from "@/data/projectsData";

export default function ProjectCard({
  projectName,
  size,
  location,
  images,
}: ProjectItem) {
  const [activeIdx, setActiveIdx] = useState(0);

  const prevSlide = () => {
    setActiveIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="motion-item-target bg-white border border-[#292C2D]/12 rounded-xl overflow-hidden shadow-xs hover:border-[#292C2D]/35 transition-all duration-300 flex flex-col group">
      {/* 1. MAIN DISPLAY IMAGE VIEWPORT */}
      <div className="relative w-full aspect-[16/10] bg-[#292C2D]/5 overflow-hidden">
        {images && images.length > 0 ? (
          <Image
            src={images[activeIdx] || images[0]}
            alt={`${projectName} - View ${activeIdx + 1}`}
            fill
            className="object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#292C2D]/40 font-mono text-xs">
            NO IMAGE AVAILABLE
          </div>
        )}

        {/* Image Index Indicator Counter */}
        {images && images.length > 1 && (
          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white font-mono text-[0.65rem] px-2.5 py-0.5 rounded-full tracking-wider">
            {activeIdx + 1} / {images.length}
          </div>
        )}

        {/* Carousel Arrow Controls (Visible on Hover) */}
        {images && images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevSlide();
              }}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-black/70 transition-all duration-200"
              aria-label="Previous Project Image"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextSlide();
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-black/70 transition-all duration-200"
              aria-label="Next Project Image"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </>
        )}
        {/* Prominent Overlay Pagination Dots (Loud & Clear directly on Image) */}
        {images && images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center space-x-2 bg-black/45 backdrop-blur-md px-3.5 py-1.5 rounded-full z-10 border border-white/15">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx(idx);
                }}
                className={`transition-all duration-300 rounded-full ${
                  idx === activeIdx
                    ? "w-6 h-2 bg-white shadow-sm"
                    : "w-2 h-2 bg-white/50 hover:bg-white/90"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* 2. CARD CONTENT & METADATA BLOCK */}
      <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Project Title */}
          <h3 className="font-sans text-xl sm:text-2xl font-light text-[#292C2D] tracking-tight leading-snug">
            {projectName}
          </h3>
        </div>

        {/* Clean Spec Grid: Covered Area & Location (No Partitioning Line, Slate Color Palette) */}
        <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm font-sans pt-1">
          <div>
            <span className="font-mono text-[0.65rem] tracking-wider text-[#414141]/70 uppercase font-medium block">
              COVERED AREA
            </span>
            <span className="font-mono font-normal text-[#292C2D] text-sm sm:text-base">
              {size}
            </span>
          </div>

          <div>
            <span className="font-mono text-[0.65rem] tracking-wider text-[#414141]/70 uppercase font-medium block">
              LOCATION
            </span>
            <span className="font-sans font-light text-[#292C2D] text-sm sm:text-base uppercase tracking-wider">
              {location}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
