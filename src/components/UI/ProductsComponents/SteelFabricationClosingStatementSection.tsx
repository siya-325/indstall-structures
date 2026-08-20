import MotionWrapper from "@/components/motion/MotionWrapper";

export default function SteelFabricationClosingStatementSection() {
  return (
    <section className="w-full bg-white text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 pt-12 sm:pt-16 pb-16 sm:pb-24">
      <MotionWrapper className="max-w-8xl w-full space-y-6 sm:space-y-8 laptop:pl-16 desktop:pl-24" direction="up">
        {/* Section Heading */}
        <h2 className="text-2xl sm:text-3xl laptop:text-[28px] desktop:text-[36px] font-light text-[#292C2D] tracking-tight leading-snug font-sans max-w-6xl">
          When engineering, fabrication and experience come together, steel becomes more than a material — it becomes a solution built around the demands of your project.
        </h2>

        {/* Body Paragraph */}
        <div className="space-y-4 text-base sm:text-lg laptop:text-[1.05rem] desktop:text-[1.15rem] font-light text-[#414141] leading-relaxed font-sans max-w-6xl">
          <p>
            Steel fabrication takes more than shaping and assembling steel. It takes the right engineering, manufacturing capabilities and attention to detail to turn requirements into structures that perform. At INDSTAAL, we bring these capabilities together to deliver fabricated steel solutions that are precise, dependable and built around each project.
          </p>
        </div>
      </MotionWrapper>
    </section>
  );
}
