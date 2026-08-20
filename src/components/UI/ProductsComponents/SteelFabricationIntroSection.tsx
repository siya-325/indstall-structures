import MotionWrapper from "@/components/motion/MotionWrapper";

export default function SteelFabricationIntroSection() {
  return (
    <section className="w-full bg-white text-[#292C2D] pt-16 sm:pt-20 pb-8 sm:pb-10 px-6 sm:px-8 laptop:px-12">
      <div className="max-w-8xl mx-auto">
        <MotionWrapper className="grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-16 items-start" direction="up">
          {/* Left Column (5 cols): Large Statement Headline */}
          <div className="laptop:col-span-5">
            <h2 className="text-3xl sm:text-4xl laptop:text-[44px] font-light text-[#292C2D] tracking-tight leading-[1.15] font-sans uppercase">
              Precision Steel Fabrication For Industrial Excellence
            </h2>
          </div>

          {/* Right Column (7 cols): Narrative Body Copy */}
          <div className="laptop:col-span-7 space-y-6 text-base sm:text-lg font-light text-[#414141] leading-relaxed font-sans">
            <p>
              Indstaal Infrastructure provides end-to-end structural steel fabrication solutions tailored for industrial facilities, commercial complexes, and heavy infrastructure projects across India. Our custom-engineered components strictly adhere to rigorous national and international quality benchmarks.
            </p>
            <p>
              Equipped with high-tonnage capacity workshops, automated Submerged Arc Welding (SAW) systems, CNC plasma shearing tools, and airless shot blasting technology, we deliver complete turn-key steel framing that ensures maximum load capacity, speed of erection, and structural longevity.
            </p>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
