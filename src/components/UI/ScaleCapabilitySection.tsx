import Image from "next/image";
import MotionWrapper from "@/components/motion/MotionWrapper";

interface ScaleCapabilitySectionProps {
  heading?: string;
  paragraphs?: string[];
  imageSrc?: string;
  imageAlt?: string;
}

export default function ScaleCapabilitySection({
  heading = "It takes more than steel to build at this scale.",
  paragraphs = [
    "Every project begins with understanding what needs to be built — and ends with delivering it to the standards it demands. At INDSTAAL, engineering expertise, experienced teams and disciplined manufacturing come together throughout the journey. From translating requirements into precise designs to fabricating and delivering structures, we stay involved across the process to ensure the work is built right.",
    "It's this combination of technical expertise, people and execution that allows us to take on demanding projects across industries and deliver solutions built for performance, reliability and long-term use.",
  ],
  imageSrc = "/scale-capability.png",
  imageAlt = "INDSTAAL Heavy Steel Fabrication and Scale Industrial Engineering Plant",
}: ScaleCapabilitySectionProps) {
  return (
    <section className="w-full bg-white text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-20 sm:py-28">
      <MotionWrapper className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-12 desktop:gap-16 items-center" direction="left">
        {/* Left Column: Content (5 out of 12 columns) */}
        <div className="laptop:col-span-5 space-y-3.5 desktop:space-y-4 flex flex-col justify-center">
          <h2 className="text-2xl sm:text-3xl laptop:text-[26px] desktop:text-[34px] font-light text-[#292C2D] tracking-tight leading-snug font-sans">
            {heading}
          </h2>

          <div className="space-y-3 text-[#414141] font-light text-base sm:text-lg laptop:text-[1rem] desktop:text-[1.1rem] leading-relaxed">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>

        {/* Right Column: Industrial Image Showcase (7 out of 12 columns) */}
        <div className="laptop:col-span-7 relative w-full aspect-[612.25/345.27] rounded-md overflow-hidden group shadow-sm">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
        </div>
      </MotionWrapper>
    </section>
  );
}
