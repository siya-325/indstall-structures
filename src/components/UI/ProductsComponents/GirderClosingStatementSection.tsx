import MotionWrapper from "@/components/motion/MotionWrapper";

export default function GirderClosingStatementSection() {
  return (
    <section className="w-full bg-white text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 pt-12 sm:pt-16 pb-16 sm:pb-24">
      <MotionWrapper className="max-w-8xl w-full space-y-6 sm:space-y-8 laptop:pl-16 desktop:pl-24" direction="up">
        {/* Section Heading */}
        <h2 className="text-2xl sm:text-3xl laptop:text-[28px] desktop:text-[36px] font-light text-[#292C2D] tracking-tight leading-snug font-sans max-w-6xl">
          Where strength, connectivity and engineering come together to build the bridges India needs for a more connected future.
        </h2>

        {/* Body Paragraph */}
        <div className="space-y-4 text-base sm:text-lg laptop:text-[1.05rem] desktop:text-[1.15rem] font-light text-[#414141] leading-relaxed font-sans max-w-6xl">
          <p>
            Steel girder bridges play an important role in India’s growing infrastructure, offering the strength, durability and flexibility needed across road, railway and other demanding projects. At INDSTAAL, we combine engineering expertise, steel fabrication and project experience to develop girder solutions around each project’s requirements — precise, dependable and built to perform for years to come.
          </p>
        </div>
      </MotionWrapper>
    </section>
  );
}
