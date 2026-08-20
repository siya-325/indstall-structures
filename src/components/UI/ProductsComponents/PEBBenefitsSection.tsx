import MotionWrapper from "@/components/motion/MotionWrapper";

export interface PEBBenefit {
  id: string;
  title: string;
  description: string;
}

const pebBenefits: PEBBenefit[] = [
  {
    id: "cost-efficiency",
    title: "Cost-Efficiency",
    description:
      "One of the most significant advantages of opting for pre-engineered buildings is the reduction in construction costs. As the components are prefabricated in the factory, there are fewer labor and material costs, which directly impacts the overall expenditure.",
  },
  {
    id: "speed-of-construction",
    title: "Speed of Construction",
    description:
      "With pre-engineered steel buildings, the entire process from design to installation is faster than conventional methods. The assembly of pre-fabricated components at the site is much quicker, reducing the time required for project completion.",
  },
  {
    id: "customizability",
    title: "Customizability",
    description:
      "Indstaal Infrastructure offers tailor-made solutions, ensuring that the pre-engineered building design meets the client’s aesthetic and functional needs. Customization options include the building’s size, shape, layout, and roofing systems.",
  },
  {
    id: "durability-sustainability",
    title: "Durability and Sustainability",
    description:
      "Pre-engineered buildings are built with high-quality materials, which ensure longevity and sustainability. These buildings are resistant to weather extremes, fire, and other environmental conditions, making them a wise investment for long-term use.",
  },
  {
    id: "energy-efficiency",
    title: "Energy Efficiency",
    description:
      "The use of insulated panels and advanced construction techniques in pre-engineered buildings helps reduce energy consumption. As industries and businesses increasingly focus on sustainability, pre-fabricated steel buildings provide an eco-friendly alternative to traditional structures.",
  },
];

export default function PEBBenefitsSection() {
  return (
    <section className="w-full bg-white text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-16 sm:py-24 border-t border-[#292C2D]/10">
      <MotionWrapper className="max-w-8xl w-full space-y-12 sm:space-y-16" direction="up">
        {/* Section Headline */}
        <div className="max-w-4xl">
          <h2 className="text-3xl sm:text-4xl laptop:text-[38px] desktop:text-[44px] font-light text-[#292C2D] tracking-tight leading-snug font-sans">
            Benefits of Pre-Engineered Buildings
          </h2>
        </div>

        {/* Benefits List (No top border, no numbers, mono uppercase titles matching screenshot) */}
        <div className="flex flex-col">
          {pebBenefits.map((benefit) => (
            <div
              key={benefit.id}
              className="motion-item-target grid grid-cols-1 laptop:grid-cols-12 gap-4 laptop:gap-12 items-start py-8 sm:py-10 border-b border-[#292C2D]/15 last:border-b-0"
            >
              {/* Left Column (4 cols): Mono Uppercase Title matching screenshot */}
              <div className="laptop:col-span-4 flex items-start">
                <h3 className="font-mono text-sm sm:text-base desktop:text-lg uppercase tracking-[0.2em] font-normal text-[#292C2D] leading-snug">
                  {benefit.title}
                </h3>
              </div>

              {/* Right Column (8 cols): Description Content */}
              <div className="laptop:col-span-8 laptop:pl-8 desktop:pl-16">
                <p className="text-base sm:text-lg font-light text-[#414141] leading-relaxed font-sans">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </MotionWrapper>
    </section>
  );
}
