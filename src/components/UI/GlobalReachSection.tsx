import { ArrowUpRight, Globe, MapPin, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";
import MotionWrapper from "@/components/motion/MotionWrapper";

export default function GlobalReachSection() {
  return (
    <section className="w-full bg-[#292C2D] text-white flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-24 sm:py-32 overflow-hidden relative border-t border-white/10">
      {/* Background Subtle Gradient Overlay */}
      <div className="absolute inset-0 bg-radial from-white/[0.03] via-transparent to-transparent pointer-events-none" />

      <MotionWrapper className="max-w-8xl w-full space-y-12 sm:space-y-16 relative z-10">
        {/* 1. HEADING + SUPPORTING COPY (Spacious Centered/Left Stack) */}
        <div className="max-w-4xl space-y-4 sm:space-y-6">
          <h2 className="text-3xl sm:text-5xl laptop:text-5xl desktop:text-6xl font-light text-white tracking-tight font-sans leading-[1.15]">
            Built here. Trusted beyond borders.
          </h2>

          <p className="text-base sm:text-lg laptop:text-xl font-light text-[#F7F7F5]/70 leading-relaxed font-sans max-w-2xl">
            From India to international markets, INDSTAAL&apos;s structures have found their place across borders. Our growing global reach reflects the confidence clients place in our ability to deliver at scale.
          </p>
        </div>

        {/* 2. LARGE SUBTLE GEOGRAPHIC / WORLD MAP VISUAL */}
        <div className="relative w-full aspect-[2/1] sm:aspect-[2.2/1] rounded-xl overflow-hidden bg-white/[0.02] border border-white/10 p-6 sm:p-10">
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

          {/* Minimalist World Map Vector Illustration */}
          <div className="relative w-full h-full flex items-center justify-center">
            <svg
              viewBox="0 0 1000 500"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full text-white/10"
            >
              {/* Continent Outlines / Simplified Geometries */}
              {/* North America */}
              <path
                d="M120 100 C150 80, 250 70, 300 120 C320 140, 280 200, 220 220 C180 230, 140 180, 100 150 Z"
                fill="currentColor"
              />
              {/* South America */}
              <path
                d="M260 250 C300 250, 340 300, 320 380 C300 430, 270 450, 250 400 C240 350, 230 280, 260 250 Z"
                fill="currentColor"
              />
              {/* Europe */}
              <path
                d="M480 90 C540 80, 580 110, 560 160 C520 170, 470 150, 460 120 Z"
                fill="currentColor"
              />
              {/* Africa */}
              <path
                d="M470 180 C540 170, 600 220, 580 320 C550 380, 500 390, 460 320 C440 260, 450 200, 470 180 Z"
                fill="currentColor"
              />
              {/* Asia / Eurasia */}
              <path
                d="M580 80 C680 60, 850 80, 880 160 C860 220, 750 240, 650 200 C600 180, 560 120, 580 80 Z"
                fill="currentColor"
              />
              {/* India Region Accent Highlight */}
              <path
                d="M660 190 L710 210 L680 270 L650 230 Z"
                fill="#C99F32"
                fillOpacity="0.15"
                stroke="#C99F32"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              {/* Australia */}
              <path
                d="M800 320 C850 310, 900 340, 880 390 C840 410, 790 390, 780 350 Z"
                fill="currentColor"
              />

              {/* International Arc Flight / Export Routes from India (670, 230) */}

              {/* Arc 1: India to Middle East */}
              <path
                d="M670 230 Q580 180 540 210"
                stroke="#C99F32"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="opacity-70"
              />
              <circle cx="540" cy="210" r="3" fill="#C99F32" />

              {/* Arc 2: India to Africa */}
              <path
                d="M670 230 Q570 260 520 300"
                stroke="#C99F32"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="opacity-70"
              />
              <circle cx="520" cy="300" r="3" fill="#C99F32" />

              {/* Arc 3: India to Southeast Asia */}
              <path
                d="M670 230 Q750 240 800 250"
                stroke="#C99F32"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="opacity-70"
              />
              <circle cx="800" cy="250" r="3" fill="#C99F32" />

              {/* Arc 4: India to Europe */}
              <path
                d="M670 230 Q580 120 510 120"
                stroke="#C99F32"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="opacity-60"
              />
              <circle cx="510" cy="120" r="3" fill="#C99F32" />

              {/* Primary Origin Hub Pulse — India (670, 230) */}
              <circle cx="670" cy="230" r="14" fill="#C99F32" fillOpacity="0.2" className="animate-ping" />
              <circle cx="670" cy="230" r="6" fill="#C99F32" />
              <circle cx="670" cy="230" r="2.5" fill="#FFFFFF" />
            </svg>

            {/* Overlaid Origin Label */}
            <div className="absolute top-[42%] left-[64%] sm:left-[66%] -translate-y-1/2 flex items-center space-x-2 bg-[#292C2D]/90 border border-[#C99F32]/40 backdrop-blur-md px-3 py-1.5 rounded-full shadow-lg">
              <span className="w-2 h-2 rounded-full bg-[#C99F32] animate-pulse" />
              <span className="font-mono text-[10px] sm:text-xs tracking-widest text-white uppercase font-medium">
                INDIA ORIGIN
              </span>
            </div>
          </div>
        </div>

        {/* 3. SMALL SUPPORTING EXPORT / GLOBAL REACH DETAIL */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-4 border-t border-white/10">
          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-[#C99F32] shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-sans text-sm sm:text-base font-normal text-white uppercase tracking-wider">
                Cross-Border Logistics
              </h4>
              <p className="font-sans text-xs sm:text-sm font-light text-[#F7F7F5]/60 leading-relaxed">
                Pre-engineered components containerized for seamless international sea and land freight.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-[#C99F32] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-sans text-sm sm:text-base font-normal text-white uppercase tracking-wider">
                Global Code Compliance
              </h4>
              <p className="font-sans text-xs sm:text-sm font-light text-[#F7F7F5]/60 leading-relaxed">
                Engineered to stringent international building standards (IS, AISC, Eurocode standards).
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-[#C99F32] shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-sans text-sm sm:text-base font-normal text-white uppercase tracking-wider">
                Export Packaging
              </h4>
              <p className="font-sans text-xs sm:text-sm font-light text-[#F7F7F5]/60 leading-relaxed">
                Heavy structural steel bundled and sea-worthy wrapped for zero-damage transit arrival.
              </p>
            </div>
          </div>
        </div>
      </MotionWrapper>
    </section>
  );
}
