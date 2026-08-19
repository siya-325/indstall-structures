import MotionWrapper from "@/components/motion/MotionWrapper";

export interface PillarItem {
  number: string;
  title: string;
  description: string;
}

const defaultPillars: PillarItem[] = [
  {
    number: "01",
    title: "We engineer with purpose.",
    description:
      "Every project starts with understanding what the structure needs to do. Our engineering approach focuses on practical, precise solutions that are ready for real-world demands.",
  },
  {
    number: "02",
    title: "We don't compromise on what goes into it.",
    description:
      "From steel and components to fabrication, we maintain quality throughout the process so the finished structure performs as it should.",
  },
  {
    number: "03",
    title: "Experience matters when the work gets complex.",
    description:
      "Our engineers, fabricators and project teams bring hands-on experience to the job, helping us handle demanding requirements with confidence.",
  },
  {
    number: "04",
    title: "We work around your project, not a fixed formula.",
    description:
      "Every client has different requirements, constraints and expectations. We work closely with you to shape the solution around what the project actually needs.",
  },
  {
    number: "05",
    title: "We use technology where it makes a difference.",
    description:
      "Modern engineering and detailing tools help us plan, coordinate and execute with greater accuracy, especially when projects become more complex.",
  },
  {
    number: "06",
    title: "We keep the whole process connected.",
    description:
      "By bringing engineering, fabrication and project execution together, we can maintain better coordination and control from the first stage through to delivery.",
  },
];

interface AboutPillarsSectionProps {
  headline?: string;
  pillars?: PillarItem[];
}

export default function AboutPillarsSection({
  headline = "We bring together the engineering, people and precision needed to build structures that perform.",
  pillars = defaultPillars,
}: AboutPillarsSectionProps) {
  return (
    <section className="w-full bg-[#F7F7F5] text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-20 sm:py-28 border-t border-b border-[#292C2D]/10">
      <MotionWrapper className="max-w-8xl w-full space-y-14 sm:space-y-20" direction="up">
        {/* Main Section Headline (Heading Only) */}
        <div className="max-w-4xl">
          <h2 className="text-2xl sm:text-3xl laptop:text-4xl desktop:text-[42px] font-light text-[#292C2D] tracking-tight leading-snug font-sans">
            {headline}
          </h2>
        </div>

        {/* 6 Feature Grid Columns (Adjacent Large Numbers & Headings, No Hover Yellow) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 laptop:grid-cols-3 gap-8 sm:gap-10 laptop:gap-x-12 laptop:gap-y-16">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.number}
              className={`motion-item-target flex flex-col space-y-3 ${
                idx === 0
                  ? "pt-0 border-t-0"
                  : idx < 3
                  ? "border-t border-[#292C2D]/20 pt-6 laptop:border-t-0 laptop:pt-0"
                  : "border-t border-[#292C2D]/20 pt-6"
              }`}
            >
              {/* Top Row: Vertically Centered Gold Number & Feature Heading */}
              <div className="flex items-center space-x-3.5 sm:space-x-4">
                <span className="font-sans text-4xl sm:text-5xl laptop:text-6xl desktop:text-7xl font-light text-[#C99F32] tracking-tight shrink-0 leading-none">
                  {pillar.number}
                </span>
                <h3 className="text-lg sm:text-xl laptop:text-[22px] font-light text-[#292C2D] tracking-tight leading-snug font-sans">
                  {pillar.title}
                </h3>
              </div>

              {/* Pillar Description */}
              <p className="text-sm sm:text-base font-light text-[#414141] leading-relaxed font-sans pt-1">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </MotionWrapper>
    </section>
  );
}
