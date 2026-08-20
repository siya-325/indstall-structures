import Image from "next/image";
import MotionWrapper from "@/components/motion/MotionWrapper";

export interface CSRPillar {
  id: string;
  number: string;
  title: string;
  description: string;
  imageSrc: string;
}

const csrPillars: CSRPillar[] = [
  {
    id: "environment",
    number: "01",
    title: "Engineered for a cleaner footprint.",
    description:
      "We actively cut our carbon footprint by implementing energy-efficient manufacturing processes, minimizing scrap steel waste, and integrating sustainable structural practices into every building we detail.",
    imageSrc: "/csr/environment.webp",
  },
  {
    id: "community",
    number: "02",
    title: "Growing together with our neighbors.",
    description:
      "We invest directly in local schools, healthcare access, and vocational skill programs in industrial regions, creating long-term opportunities and lasting value for families where we operate.",
    imageSrc: "/csr/community.webp",
  },
  {
    id: "wellbeing",
    number: "03",
    title: "Our people always come first.",
    description:
      "We build a workplace rooted in safety, continuous learning, and human dignity. From regular health camps to comprehensive safety training, we ensure every team member goes home safe every single day.",
    imageSrc: "/csr/wellbeing.webp",
  },
  {
    id: "innovation",
    number: "04",
    title: "Progress crafted with care.",
    description:
      "True innovation goes beyond engineering stronger steel. We design every project with environmental durability and human safety at the center, proving that industrial progress and social care belong together.",
    imageSrc: "/csr/innovation.webp",
  },
];

export default function CSRSection() {
  return (
    <div className="w-full bg-white text-[#292C2D]">
      {/* 1. SWARA INITIATIVE FEATURE BLOCK (STRUCTURE MATCHING ABOUT/WHO WE ARE SECTION) */}
      <section className="w-full bg-white text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 pt-12 sm:pt-20 pb-12 sm:pb-20 border-b border-[#292C2D]/10">
        <MotionWrapper
          className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-12 desktop:gap-16 items-center"
          direction="up"
        >
          {/* Left Column: Image Showcase (7 out of 12 columns) */}
          <div className="laptop:col-span-7 relative w-full aspect-[612.25/345.27] rounded-md overflow-hidden group shadow-sm bg-[#292C2D]/5">
            <Image
              src="/csr/swara-initiative-clean.jpg"
              alt="SWARA Initiative — Empowering Girl Children & Education"
              fill
              className="object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
              sizes="(max-width: 1024px) 100vw, 58vw"
              priority
            />
          </div>

          {/* Right Column: Narrative Content (5 out of 12 columns) */}
          <div className="laptop:col-span-5 space-y-3.5 desktop:space-y-4 flex flex-col justify-center">
            {/* Section Heading */}
            <h2 className="text-2xl sm:text-3xl laptop:text-3xl desktop:text-4xl font-light text-[#292C2D] tracking-tight leading-snug font-sans">
              SWARA — Secure Wings for All Rising Angels
            </h2>

            {/* Body Paragraphs */}
            <div className="space-y-3 text-[#414141] font-light text-base sm:text-lg laptop:text-[1rem] desktop:text-[1.1rem] leading-relaxed">
              <p>
                Launched under the visionary leadership of Mr. Jay Patel, SWARA is INDSTAAL&apos;s flagship initiative created to support and empower girl children across our worker community and employee families.
              </p>
              <p>
                We believe every daughter born to an INDSTAAL team member is not a financial burden — she is a blessing, a future leader, and the foundation of tomorrow&apos;s society. Through SWARA, we actively fund education, healthcare, and growth opportunities so every young girl can rise with confidence and strength.
              </p>
            </div>
          </div>
        </MotionWrapper>
      </section>

      {/* 2. OUR CSR PRIORITIES (VERTICAL STACKED LIST WITHOUT EYEBROW) */}
      <section className="w-full bg-white flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-20 sm:py-28">
        <MotionWrapper className="max-w-8xl w-full space-y-12 sm:space-y-16" direction="up">
          {/* Main Section Headline (No Eyebrow) */}
          <div className="max-w-4xl">
            <h2 className="text-2xl sm:text-3xl laptop:text-4xl desktop:text-[42px] font-light text-[#292C2D] tracking-tight leading-snug font-sans">
              How we take responsibility, protect our people and support the communities we share.
            </h2>
          </div>

          {/* Listed Points with 4:8 Split (Left 4 cols: Icon + Title, Right 8 cols: Content) */}
          <div className="flex flex-col">
            {csrPillars.map((pillar, idx) => (
              <div
                key={pillar.id}
                className={`motion-item-target grid grid-cols-1 laptop:grid-cols-12 gap-4 laptop:gap-12 items-start py-8 sm:py-10 ${idx === 0 ? "border-t-0 pt-0" : "border-t border-[#292C2D]/20"
                  }`}
              >
                {/* Left (4 Columns): Large Prominent Icon & Point Heading */}
                <div className="laptop:col-span-4 flex items-center space-x-5 sm:space-x-6">
                  <div className="relative w-18 h-18 sm:w-24 sm:h-24 desktop:w-28 desktop:h-28 shrink-0">
                    <Image
                      src={pillar.imageSrc}
                      alt={pillar.title}
                      fill
                      className="object-contain"
                    />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-light text-[#292C2D] tracking-tight leading-snug font-sans">
                    {pillar.title}
                  </h3>
                </div>

                {/* Right (8 Columns): Description Content with Expanded Left Margin */}
                <div className="laptop:col-span-8 laptop:pl-16 desktop:pl-28">
                  <p className="text-base sm:text-lg font-light text-[#414141] leading-relaxed font-sans">
                    {pillar.description}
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
