import MotionWrapper from "@/components/motion/MotionWrapper";

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
}

export interface ApplicationItem {
  id: string;
  title: string;
  description: string;
}

const whyChooseList: WhyChooseItem[] = [
  {
    id: "01",
    title: "In-House Engineering & 3D Detailing",
    description:
      "Our team of expert structural engineers uses advanced 3D modeling and Tekla software to ensure precise shop drawings, clash detection, and seamless integration between design and shop floor manufacturing.",
  },
  {
    id: "02",
    title: "State-of-the-Art Production Facilities",
    description:
      "Operating high-capacity manufacturing units equipped with multi-head CNC plasma cutters, automated Submerged Arc Welding (SAW) beam lines, and high-tonnage hydraulic presses for rapid throughput.",
  },
  {
    id: "03",
    title: "Rigorous Quality Assurance & NDT Testing",
    description:
      "All fabricated steel members undergo non-destructive testing (NDT), ultrasonic inspection, and dimensional verification to comply strictly with ISO 9001:2015 and Indian Standard (IS) benchmarks.",
  },
  {
    id: "04",
    title: "Turnkey Execution & Erection Support",
    description:
      "From raw steel sourcing and shop fabrication to surface treatment, logistics, and site erection coordination, we offer a single-window solution that minimizes project downtime.",
  },
];

const advantagesList: AdvantageItem[] = [
  {
    id: "01",
    title: "High Strength-to-Weight Ratio",
    description:
      "Structural steel offers superior load-bearing capacity while keeping structural weight minimal, reducing foundation costs and permitting expansive clear spans.",
  },
  {
    id: "02",
    title: "Accelerated Project Timelines",
    description:
      "Off-site factory fabrication runs concurrently with site foundation work, drastically reducing overall project completion times compared to traditional concrete construction.",
  },
  {
    id: "03",
    title: "High Design Flexibility & Modularity",
    description:
      "Steel structures can be easily modified, expanded, or reconfigured to adapt to future industrial operational requirements and machinery upgrades.",
  },
  {
    id: "04",
    title: "Superior Corrosion Protection & Longevity",
    description:
      "Automated airless shot blasting up to Sa 2.5 cleanliness combined with multi-coat industrial epoxy and polyurethane paint systems ensures decadal resistance against harsh weather.",
  },
];

const applicationsList: ApplicationItem[] = [
  {
    id: "01",
    title: "Industrial Plants & Warehouses",
    description:
      "Heavy-duty factory sheds, manufacturing facilities, logistics hubs, and clear-span storage warehouses designed for heavy crane loads and large operational clear heights.",
  },
  {
    id: "02",
    title: "Heavy Infrastructure & Bridges",
    description:
      "Railway overbridges (ROBs), highway flyovers, pedestrian foot-overbridges (FOBs), and heavy plate girder systems engineered to support high dynamic loads.",
  },
  {
    id: "03",
    title: "Commercial & Multi-Story Steel Framing",
    description:
      "Composite steel floor framing, high-rise structural columns, atrium trusses, and architectural entrance canopies for modern commercial and institutional developments.",
  },
  {
    id: "04",
    title: "Specialized Equipment & Support Structures",
    description:
      "Heavy overhead crane gantry girders, conveyor gantries, pipe rack structures, heavy equipment support platforms, and industrial staging towers.",
  },
];

export default function SteelFabricationSpecificationsSection() {
  return (
    <div className="w-full bg-white text-[#292C2D] flex flex-col">
      {/* 1. WHY CHOOSE INDSTAAL INFRASTRUCTURE */}
      <section
        id="why-choose"
        className="w-full bg-white flex justify-center px-6 sm:px-8 laptop:px-12 py-16 sm:py-24 border-t border-[#292C2D]/15 scroll-mt-56"
      >
        <MotionWrapper className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-16 items-start" direction="up">
          {/* Left Column (4 cols): Sticky Section Header */}
          <div className="laptop:col-span-4 space-y-4 laptop:sticky laptop:top-56">
            <h2 className="text-3xl sm:text-4xl laptop:text-[38px] desktop:text-[44px] font-light text-[#292C2D] tracking-tight leading-[1.15] font-sans">
              Why Choose Indstaal Infrastructure as Your Steel Fabrication Manufacturer?
            </h2>
          </div>

          {/* Right Column (8 cols): Why Choose Grid */}
          <div className="laptop:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {whyChooseList.map((item) => (
              <div
                key={item.id}
                className="bg-[#F7F7F5] border border-[#292C2D]/12 rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-[#292C2D]/35 hover:shadow-xs space-y-4"
              >
                <span className="font-mono text-sm font-normal text-[#C99F32]">
                  {item.id}
                </span>
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-light text-[#292C2D] tracking-tight font-sans">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base font-light text-[#414141] leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </MotionWrapper>
      </section>

      {/* 2. ADVANTAGES OF STEEL FABRICATION */}
      <section
        id="advantages"
        className="w-full bg-[#F7F7F5] flex justify-center px-6 sm:px-8 laptop:px-12 py-16 sm:py-24 border-t border-[#292C2D]/15 scroll-mt-56"
      >
        <MotionWrapper className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-16 items-start" direction="up">
          {/* Left Column (4 cols): Sticky Section Header */}
          <div className="laptop:col-span-4 space-y-4 laptop:sticky laptop:top-56">
            <h2 className="text-3xl sm:text-4xl laptop:text-[38px] desktop:text-[44px] font-light text-[#292C2D] tracking-tight leading-[1.15] font-sans">
              Advantages of Steel Fabrication by Indstaal Infrastructure
            </h2>
          </div>

          {/* Right Column (8 cols): Advantages Step List */}
          <div className="laptop:col-span-8 space-y-6">
            {advantagesList.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#292C2D]/12 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6 transition-all duration-300 hover:border-[#292C2D]/35 hover:shadow-xs"
              >
                <span className="font-mono text-2xl sm:text-3xl font-normal text-[#C99F32] shrink-0 pt-0.5">
                  {item.id}
                </span>
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-light text-[#292C2D] tracking-tight font-sans">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base font-light text-[#414141] leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </MotionWrapper>
      </section>

      {/* 3. APPLICATIONS OF STEEL FABRICATION */}
      <section
        id="applications"
        className="w-full bg-white flex justify-center px-6 sm:px-8 laptop:px-12 py-16 sm:py-24 border-t border-[#292C2D]/15 scroll-mt-56"
      >
        <MotionWrapper className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-16 items-start" direction="up">
          {/* Left Column (4 cols): Sticky Section Header */}
          <div className="laptop:col-span-4 space-y-4 laptop:sticky laptop:top-56">
            <h2 className="text-3xl sm:text-4xl laptop:text-[38px] desktop:text-[44px] font-light text-[#292C2D] tracking-tight leading-[1.15] font-sans">
              Applications of Steel Fabrication
            </h2>
          </div>

          {/* Right Column (8 cols): Applications Grid */}
          <div className="laptop:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {applicationsList.map((item) => (
              <div
                key={item.id}
                className="bg-[#F7F7F5] border border-[#292C2D]/12 rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-[#292C2D]/35 hover:shadow-xs space-y-4"
              >
                <span className="font-mono text-sm font-normal text-[#C99F32]">
                  {item.id}
                </span>
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-light text-[#292C2D] tracking-tight font-sans">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base font-light text-[#414141] leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </MotionWrapper>
      </section>
    </div>
  );
}
