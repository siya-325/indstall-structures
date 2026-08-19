"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import MotionWrapper from "@/components/motion/MotionWrapper";

export interface MachineryItem {
  id: string;
  name: string;
  src: string;
  gridSpan: string;
}

const machineryAssets: MachineryItem[] = [
  {
    id: "infra-1",
    name: "Airless Tunnel Type Shot Blasting Machine",
    src: "/infra/infra-1.webp",
    gridSpan: "col-span-12 laptop:col-span-7 h-[360px] sm:h-[420px] desktop:h-[460px]",
  },
  {
    id: "infra-5",
    name: "Plasma Cutting Machine",
    src: "/infra/infra-5.webp",
    gridSpan: "col-span-12 laptop:col-span-5 h-[360px] sm:h-[420px] desktop:h-[460px]",
  },
  {
    id: "infra-6",
    name: "Shearing Machine",
    src: "/infra/infra-6.webp",
    gridSpan: "col-span-12 md:col-span-6 laptop:col-span-4 h-[300px] sm:h-[350px]",
  },
  {
    id: "infra-4",
    name: "Line - 1 PHI & Assembly with Automatic Welding Machine (SAW)",
    src: "/infra/infra-4.webp",
    gridSpan: "col-span-12 md:col-span-6 laptop:col-span-4 h-[300px] sm:h-[350px]",
  },
  {
    id: "infra-3",
    name: "Line - 2 PHI & Assembly with Automatic Welding Machine (SAW)",
    src: "/infra/infra-3.webp",
    gridSpan: "col-span-12 md:col-span-12 laptop:col-span-4 h-[300px] sm:h-[350px]",
  },
  {
    id: "infra-7",
    name: "Gutter Forming Machine",
    src: "/infra/infra-7.webp",
    gridSpan: "col-span-12 md:col-span-6 laptop:col-span-6 h-[320px] sm:h-[380px]",
  },
  {
    id: "infra-2",
    name: "SSR Machine",
    src: "/infra/infra-2.webp",
    gridSpan: "col-span-12 md:col-span-6 laptop:col-span-6 h-[320px] sm:h-[380px]",
  },
];

export default function InfraGallerySection() {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setActiveImageIndex(index);
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
  };

  const nextImage = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((prev) => (prev! + 1) % machineryAssets.length);
    }
  };

  const prevImage = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((prev) => (prev! - 1 + machineryAssets.length) % machineryAssets.length);
    }
  };

  // Handle keyboard navigation (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeImageIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImageIndex]);

  return (
    <section className="w-full bg-white text-[#292C2D] py-16 sm:py-24 px-6 sm:px-8 laptop:px-12 border-t border-[#292C2D]/10">
      <MotionWrapper className="max-w-8xl mx-auto w-full space-y-10" direction="up">
        {/* Header */}
        <div className="border-b border-[#292C2D]/10 pb-6">
          <h2 className="text-2xl sm:text-3xl laptop:text-4xl font-light text-[#292C2D] tracking-tight font-sans uppercase">
            Machinery & Precision Equipment Powering Our Plants
          </h2>
        </div>

        {/* Asymmetrical Editorial Gallery Grid (Subtle rounded-sm sm:rounded-md) */}
        <div className="grid grid-cols-12 gap-5 sm:gap-6">
          {machineryAssets.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className={`relative overflow-hidden rounded-sm sm:rounded-md cursor-pointer group shadow-2xs hover:shadow-lg transition-all duration-500 bg-[#292C2D]/5 ${item.gridSpan}`}
            >
              <Image
                src={item.src}
                alt={item.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Title Only at Bottom */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white">
                <h3 className="font-sans text-base sm:text-lg laptop:text-xl font-normal text-white uppercase tracking-tight leading-snug">
                  {item.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </MotionWrapper>

      {/* FULLSCREEN LIGHTBOX (WHITE THEMED 100vw x 100vh) */}
      {activeImageIndex !== null && (
        <div className="fixed inset-0 z-50 bg-white text-[#292C2D] flex flex-col justify-between p-4 sm:p-8 animate-fadeIn">
          {/* Top Bar Header */}
          <div className="w-full flex items-center justify-between border-b border-[#292C2D]/10 pb-4 shrink-0 z-30">
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#414141] font-bold uppercase tracking-widest block">
                ASSET {activeImageIndex + 1} OF {machineryAssets.length}
              </span>
              <h3 className="font-sans text-lg sm:text-2xl font-light uppercase text-[#292C2D] tracking-tight">
                {machineryAssets[activeImageIndex].name}
              </h3>
            </div>

            <button
              onClick={closeLightbox}
              className="w-11 h-11 rounded-lg border border-[#292C2D]/20 bg-white text-[#292C2D] flex items-center justify-center hover:bg-[#292C2D] hover:text-white transition-all duration-300 shadow-2xs font-mono text-lg shrink-0"
              aria-label="Close fullscreen lightbox"
            >
              ✕
            </button>
          </div>

          {/* Full Viewport Image Display with Left/Right Navigation Buttons */}
          <div className="relative w-full flex-1 my-2 flex items-center justify-center">
            {/* Left Button */}
            <button
              onClick={prevImage}
              aria-label="Previous Image"
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-14 sm:h-14 rounded-lg border border-[#292C2D]/20 bg-white/90 text-[#292C2D] backdrop-blur-md flex items-center justify-center hover:bg-[#292C2D] hover:text-white transition-all duration-300 shadow-md group"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Centered High-Res Image */}
            <Image
              src={machineryAssets[activeImageIndex].src}
              alt={machineryAssets[activeImageIndex].name}
              fill
              priority
              className="object-contain p-2 sm:p-4"
              sizes="100vw"
            />

            {/* Right Button */}
            <button
              onClick={nextImage}
              aria-label="Next Image"
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-14 sm:h-14 rounded-lg border border-[#292C2D]/20 bg-white/90 text-[#292C2D] backdrop-blur-md flex items-center justify-center hover:bg-[#292C2D] hover:text-white transition-all duration-300 shadow-md group"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
