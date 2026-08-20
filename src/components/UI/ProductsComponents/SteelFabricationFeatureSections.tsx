import Image from "next/image";
import MotionWrapper from "@/components/motion/MotionWrapper";

export default function SteelFabricationFeatureSections() {
  return (
    <div className="w-full bg-white text-[#292C2D]">
      {/* 1. Heavy Structural Steel Fabrication Section */}
      <section className="w-full flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-10 sm:py-14">
        <MotionWrapper className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-12 desktop:gap-16 items-center" direction="up">
          {/* Left Column: Content (5 out of 12 columns) */}
          <div className="laptop:col-span-5 space-y-3.5 desktop:space-y-4 flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl laptop:text-[26px] desktop:text-[34px] font-light text-[#292C2D] tracking-tight leading-snug font-sans">
              Heavy Structural Steel Fabrication: Engineered for Capacity & Longevity
            </h2>
            <div className="space-y-3 text-[#414141] font-light text-base sm:text-lg laptop:text-[1rem] desktop:text-[1.1rem] leading-relaxed font-sans">
              <p>
                Structural steel fabrication forms the backbone of modern industrial architecture, enabling high-span structures, heavy load support, and custom architectural designs. Indstaal specializes in cutting, bending, assembling, and welding high-yield structural steel into custom beams, heavy columns, and intricate space trusses.
              </p>
              <p>
                Every fabricated element undergoes stringent quality checks, non-destructive testing (NDT), and precise shop assembly trials to guarantee seamless field erection and long-term structural integrity under demanding industrial environments.
              </p>
            </div>
          </div>

          {/* Right Column: Image (7 out of 12 columns) */}
          <div className="laptop:col-span-7 relative w-full aspect-[612.25/345.27] rounded-md overflow-hidden group shadow-sm border border-[#292C2D]/10 bg-[#F7F7F5]">
            <Image
              src="/products/steel-fabrication/steel-fabrication-1.webp"
              alt="Heavy Structural Steel Fabrication"
              fill
              className="object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
        </MotionWrapper>
      </section>

      {/* 2. Advanced Machinery & Beam Line Processing Section */}
      <section className="w-full flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-10 sm:py-14">
        <MotionWrapper className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-12 desktop:gap-16 items-center" direction="up">
          {/* Left Column: Image (7 out of 12 columns) */}
          <div className="laptop:col-span-7 relative w-full aspect-[612.25/345.27] rounded-md overflow-hidden group shadow-sm border border-[#292C2D]/10 bg-[#F7F7F5] order-2 laptop:order-1">
            <Image
              src="/products/steel-fabrication/steel-fabrication-2.webp"
              alt="Advanced Automated Machinery & Beam Line Processing"
              fill
              className="object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>

          {/* Right Column: Content (5 out of 12 columns) */}
          <div className="laptop:col-span-5 space-y-3.5 desktop:space-y-4 flex flex-col justify-center order-1 laptop:order-2">
            <h2 className="text-2xl sm:text-3xl laptop:text-[26px] desktop:text-[34px] font-light text-[#292C2D] tracking-tight leading-snug font-sans">
              Advanced Automated Machinery & Beam Line Fabrication
            </h2>
            <div className="space-y-3 text-[#414141] font-light text-base sm:text-lg laptop:text-[1rem] desktop:text-[1.1rem] leading-relaxed font-sans">
              <p>
                Our state-of-the-art manufacturing plants feature automated multi-head CNC plasma cutters, high-tonnage plate hydraulic press brakes, and automated Submerged Arc Welding (SAW) beam lines. This high degree of automation ensures millimeter-level precision across every component.
              </p>
              <p>
                Additionally, all structural steel members undergo airless tunnel-type shot blasting to achieve surface cleanliness up to Sa 2.5 standard, followed by high-performance anti-corrosive primer and topcoat application for maximum environmental resistance.
              </p>
            </div>
          </div>
        </MotionWrapper>
      </section>
    </div>
  );
}
