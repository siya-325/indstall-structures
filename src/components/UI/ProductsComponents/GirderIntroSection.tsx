import MotionWrapper from "@/components/motion/MotionWrapper";

export default function GirderIntroSection() {
  return (
    <section className="w-full bg-white text-[#292C2D] pt-16 sm:pt-20 pb-8 sm:pb-10 px-6 sm:px-8 laptop:px-12">
      <div className="max-w-8xl mx-auto">
        <MotionWrapper className="grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-16 items-start" direction="up">
          {/* Left Column (5 cols): Large Statement Headline */}
          <div className="laptop:col-span-5">
            <h2 className="text-3xl sm:text-4xl laptop:text-[44px] font-light text-[#292C2D] tracking-tight leading-[1.15] font-sans uppercase">
              Robust Steel Girders for Modern Infrastructure
            </h2>
          </div>

          {/* Right Column (7 cols): Narrative Body Copy */}
          <div className="laptop:col-span-7 space-y-6 text-base sm:text-lg font-light text-[#414141] leading-relaxed font-sans">
            <p>
              Our heavy steel bridge girders are engineered for strength, stability, and longevity, using high-grade materials and advanced fabrication to meet precise project needs.
            </p>
            <p>
              Designed to handle demanding loads and spans, they ensure safe, reliable bridge performance from concept to installation, forming the backbone of critical infrastructure.
            </p>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
