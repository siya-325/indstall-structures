import Image from "next/image";
import MotionWrapper from "@/components/motion/MotionWrapper";

export default function AboutStatsSection() {
  return (
    <section className="w-full bg-white text-[#292C2D] flex items-center justify-center px-4 sm:px-8 laptop:px-12 pt-4 sm:pt-8 pb-16 sm:pb-28">
      <MotionWrapper className="max-w-8xl w-full">
        {/* Responsive 8-Square Grid (2 Columns Mobile <640px, 2 Columns Tablet, 4 Columns Desktop) */}
        <div className="grid grid-cols-2 laptop:grid-cols-4 gap-3 sm:gap-6">
          {/* --- ROW 1 --- */}

          {/* 1. Square 1 (Stat): 11+ Years of Experience */}
          <div className="motion-item-target aspect-square bg-white border border-[#292C2D]/15 rounded-md p-3.5 sm:p-8 laptop:p-10 flex flex-col justify-center space-y-2 sm:space-y-6 text-left group hover:border-[#292C2D]/40 transition-colors">
            <div className="flex items-baseline space-x-0.5 sm:space-x-1">
              <span className="text-3xl sm:text-6xl laptop:text-6xl desktop:text-7xl font-light text-[#292C2D] tracking-tight font-sans">
                11
              </span>
              <span className="text-2xl sm:text-5xl laptop:text-5xl desktop:text-6xl font-normal text-[#C99F32] font-sans">
                +
              </span>
            </div>
            <p className="font-sans text-xs sm:text-base laptop:text-lg desktop:text-xl font-light text-[#414141] leading-snug">
              Years of Experience & Engineering Expertise
            </p>
          </div>

          {/* 2. Square 2 (Photo): Aerial PEB Facility */}
          <div className="motion-item-target aspect-square relative overflow-hidden rounded-md border border-[#292C2D]/15 group bg-[#292C2D]/5">
            <Image
              src="/industrial-hero.png"
              alt="INDSTAAL Heavy Industrial PEB Facility"
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
            />
          </div>

          {/* 3. Square 3 (Stat): 04 Operational Plants */}
          <div className="motion-item-target aspect-square bg-white border border-[#292C2D]/15 rounded-md p-3.5 sm:p-8 laptop:p-10 flex flex-col justify-center space-y-2 sm:space-y-6 text-left group hover:border-[#292C2D]/40 transition-colors">
            <span className="text-3xl sm:text-6xl laptop:text-6xl desktop:text-7xl font-light text-[#292C2D] tracking-tight font-sans">
              04
            </span>
            <p className="font-sans text-xs sm:text-base laptop:text-lg desktop:text-xl font-light text-[#414141] leading-snug">
              Operational Manufacturing Plants Across India
            </p>
          </div>

          {/* 4. Square 4 (Stat): 700+ Skilled Staff */}
          <div className="motion-item-target aspect-square bg-white border border-[#292C2D]/15 rounded-md p-3.5 sm:p-8 laptop:p-10 flex flex-col justify-center space-y-2 sm:space-y-6 text-left group hover:border-[#292C2D]/40 transition-colors">
            <div className="flex items-baseline space-x-0.5 sm:space-x-1">
              <span className="text-3xl sm:text-6xl laptop:text-6xl desktop:text-7xl font-light text-[#292C2D] tracking-tight font-sans">
                700
              </span>
              <span className="text-2xl sm:text-5xl laptop:text-5xl desktop:text-6xl font-normal text-[#C99F32] font-sans">
                +
              </span>
            </div>
            <p className="font-sans text-xs sm:text-base laptop:text-lg desktop:text-xl font-light text-[#414141] leading-snug">
              Skilled Manufacturing & Erection Professionals
            </p>
          </div>

          {/* --- ROW 2 --- */}

          {/* 5. Square 5 (Photo): Heavy Fabrication Plant */}
          <div className="motion-item-target aspect-square relative overflow-hidden rounded-md border border-[#292C2D]/15 group bg-[#292C2D]/5">
            <Image
              src="/scale-capability.png"
              alt="INDSTAAL Heavy Steel Fabrication Plant"
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
            />
          </div>

          {/* 6. Square 6 (Stat): 17+ Buildings Exported */}
          <div className="motion-item-target aspect-square bg-white border border-[#292C2D]/15 rounded-md p-3.5 sm:p-8 laptop:p-10 flex flex-col justify-center space-y-2 sm:space-y-6 text-left group hover:border-[#292C2D]/40 transition-colors">
            <div className="flex items-baseline space-x-0.5 sm:space-x-1">
              <span className="text-3xl sm:text-6xl laptop:text-6xl desktop:text-7xl font-light text-[#292C2D] tracking-tight font-sans">
                17
              </span>
              <span className="text-2xl sm:text-5xl laptop:text-5xl desktop:text-6xl font-normal text-[#C99F32] font-sans">
                +
              </span>
            </div>
            <p className="font-sans text-xs sm:text-base laptop:text-lg desktop:text-xl font-light text-[#414141] leading-snug">
              Pre-Engineered Buildings Exported Worldwide
            </p>
          </div>

          {/* 7. Square 7 (Stat): 50+ Design & Engineering Professionals */}
          <div className="motion-item-target aspect-square bg-white border border-[#292C2D]/15 rounded-md p-3.5 sm:p-8 laptop:p-10 flex flex-col justify-center space-y-2 sm:space-y-6 text-left group hover:border-[#292C2D]/40 transition-colors">
            <div className="flex items-baseline space-x-0.5 sm:space-x-1">
              <span className="text-3xl sm:text-6xl laptop:text-6xl desktop:text-7xl font-light text-[#292C2D] tracking-tight font-sans">
                50
              </span>
              <span className="text-2xl sm:text-5xl laptop:text-5xl desktop:text-6xl font-normal text-[#C99F32] font-sans">
                +
              </span>
            </div>
            <p className="font-sans text-xs sm:text-base laptop:text-lg desktop:text-xl font-light text-[#414141] leading-snug">
              Dedicated Design & Engineering Professionals
            </p>
          </div>

          {/* 8. Square 8 (Photo): Steel Structural Framing */}
          <div className="motion-item-target aspect-square relative overflow-hidden rounded-md border border-[#292C2D]/15 group bg-[#292C2D]/5">
            <Image
              src="/peb-showcase.png"
              alt="INDSTAAL Precision Structural Steel Framing"
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
            />
          </div>
        </div>
      </MotionWrapper>
    </section>
  );
}
