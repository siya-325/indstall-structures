import MotionWrapper from "@/components/motion/MotionWrapper";

export default function PEBIntroSection() {
  return (
    <section className="w-full bg-white text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-16 sm:py-24 border-t border-[#292C2D]/10">
      <MotionWrapper
        className="max-w-8xl w-full space-y-6 sm:space-y-8 laptop:pl-16 desktop:pl-24"
        direction="up"
      >
        {/* Section Heading */}
        <h2 className="text-2xl sm:text-3xl laptop:text-[28px] desktop:text-[36px] font-light text-[#292C2D] tracking-tight leading-snug font-sans max-w-6xl">
          Whatever you’re building, it starts with getting the fundamentals right.
        </h2>

        {/* Body Paragraphs */}
        <div className="space-y-4 max-w-4xl">
          <p className="text-base sm:text-lg laptop:text-[1.05rem] desktop:text-[1.15rem] font-light text-[#414141] leading-relaxed font-sans">
            From the first engineering decision to the final structure, a successful PEB project depends on the right combination of design, materials, manufacturing and execution. That&apos;s why we approach every project as more than a building to be delivered — it&apos;s infrastructure that needs to work for the business around it.
          </p>
          <p className="text-base sm:text-lg laptop:text-[1.05rem] desktop:text-[1.15rem] font-light text-[#414141] leading-relaxed font-sans">
            Explore how INDSTAAL approaches PEB design, manufacturing and execution.
          </p>
        </div>
      </MotionWrapper>
    </section>
  );
}
