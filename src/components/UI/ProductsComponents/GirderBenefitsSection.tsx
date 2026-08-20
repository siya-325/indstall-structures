import MotionWrapper from "@/components/motion/MotionWrapper";

export interface BenefitItem {
  id: number;
  title: string;
  description: string;
}

const benefits: BenefitItem[] = [
  {
    id: 1,
    title: "HIGH STRENGTH & HEAVY LOAD CAPACITY",
    description:
      "Steel girders have exceptional strength, which allows them to support heavy loads and withstand environmental stress. This makes them an ideal choice for steel girder railway bridges that need to support the weight of trains, as well as for steel girder building projects that require robust foundations.",
  },
  {
    id: 2,
    title: "COST-EFFECTIVE INFRASTRUCTURE",
    description:
      "Steel is an affordable and readily available material compared to others like concrete, making steel girder bridge construction a cost-effective option for long-term infrastructure projects in India.",
  },
  {
    id: 3,
    title: "FAST & CONTROLLED PREFABRICATION",
    description:
      "Steel girders can be prefabricated in a controlled environment, reducing construction time on-site. This is especially beneficial for busy areas that need bridges built in a short period.",
  },
  {
    id: 4,
    title: "VERSATILE & MODULAR ENGINEERING",
    description:
      "The steel girder bridge design can be adapted for various types of bridges, including road bridges, railway bridges, and even pedestrian bridges. The modular nature of steel girders allows them to be customized for different spans and load requirements.",
  },
];

export default function GirderBenefitsSection() {
  return (
    <section className="w-full bg-white text-[#292C2D] py-16 sm:py-24 px-6 sm:px-8 laptop:px-12 border-b border-[#292C2D]/12">
      <div className="max-w-8xl mx-auto">
        <MotionWrapper className="grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-16 items-start" direction="up">
          {/* Left Column (4 cols): Sticky Section Headline */}
          <div className="laptop:col-span-4 laptop:sticky laptop:top-36 space-y-4">
            <h2 className="text-3xl sm:text-4xl laptop:text-[40px] font-light text-[#292C2D] tracking-tight leading-snug font-sans">
              Benefits of Steel Girder Bridges
            </h2>
          </div>

          {/* Right Column (8 cols): Vertical List of Benefits */}
          <div className="laptop:col-span-8 divide-y divide-[#292C2D]/15">
            {benefits.map((benefit) => (
              <div key={benefit.id} className="py-8 first:pt-0 last:pb-0 space-y-3">
                <h3 className="font-mono text-sm sm:text-base desktop:text-lg uppercase tracking-[0.2em] font-normal text-[#292C2D]">
                  {benefit.title}
                </h3>
                <p className="text-base sm:text-lg font-light text-[#414141] leading-relaxed font-sans">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
