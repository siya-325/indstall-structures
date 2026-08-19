import MotionWrapper from "@/components/motion/MotionWrapper";

interface AboutIntroSectionProps {
  heading?: string;
  paragraph?: string;
}

export default function AboutIntroSection({
  heading = "We’ve spent more than four decades building what industry needs to move forward.",
  paragraph = "From pre-engineered buildings to complex steel structures, INDSTAAL has grown by expanding its engineering capabilities, manufacturing strength and project experience. Today, we bring these capabilities together to take on demanding projects with scale, precision and reliability.",
}: AboutIntroSectionProps) {
  return (
    <section className="w-full bg-white text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 pt-16 sm:pt-24 pb-6 sm:pb-10">
      <MotionWrapper className="max-w-8xl w-full space-y-6 sm:space-y-8 laptop:pl-16 desktop:pl-24" direction="up">
        {/* Section Heading */}
        <h2 className="text-2xl sm:text-3xl laptop:text-[28px] desktop:text-[36px] font-light text-[#292C2D] tracking-tight leading-snug font-sans max-w-6xl">
          {heading}
        </h2>

        {/* Body Paragraph */}
        <p className="text-base sm:text-lg laptop:text-[1.05rem] desktop:text-[1.15rem] font-light text-[#414141] leading-relaxed font-sans max-w-4xl">
          {paragraph}
        </p>
      </MotionWrapper>
    </section>
  );
}
