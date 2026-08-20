import Image from "next/image";
import MotionWrapper from "@/components/motion/MotionWrapper";

export default function PEBWhyChooseSection() {
  return (
    <section className="w-full bg-[#F7F7F5] text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-16 sm:py-24 border-t border-[#292C2D]/10">
      <MotionWrapper
        className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-12 desktop:gap-16 items-center"
        direction="right"
      >
        {/* Left Column: Image Showcase (7 out of 12 columns) */}
        <div className="laptop:col-span-7 relative w-full aspect-[612.25/345.27] rounded-md overflow-hidden group shadow-sm laptop:order-1">
          <Image
            src="/products/peb/peb-about.webp"
            alt="Why does the right PEB partner make a difference?"
            fill
            className="object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
        </div>

        {/* Right Column: Narrative Content (5 out of 12 columns) */}
        <div className="laptop:col-span-5 space-y-3.5 desktop:space-y-4 flex flex-col justify-center laptop:order-2">
          <h2 className="text-2xl sm:text-3xl laptop:text-[26px] desktop:text-[34px] font-light text-[#292C2D] tracking-tight leading-snug font-sans">
            Why does the right PEB partner make a difference?
          </h2>

          <div className="space-y-3 text-[#414141] font-light text-base sm:text-lg laptop:text-[1rem] desktop:text-[1.1rem] leading-relaxed">
            <p>
              Choosing a PEB manufacturer is about more than getting a structure designed and fabricated. You need a partner who understands your requirements, gets the engineering right and carries the project through with quality and reliability.
            </p>
            <p>
              At INDSTAAL, we bring engineering, manufacturing and project execution together to deliver PEB solutions built around how your facility needs to work — from industrial buildings and warehouses to more demanding projects.
            </p>
            <p>
              That means better coordination, greater control and a structure built to perform for the long term.
            </p>
          </div>
        </div>
      </MotionWrapper>
    </section>
  );
}
