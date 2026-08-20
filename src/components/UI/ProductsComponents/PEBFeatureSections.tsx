import Image from "next/image";
import MotionWrapper from "@/components/motion/MotionWrapper";

interface FeatureSectionData {
  id: string;
  title: string;
  paragraphs: string[];
  imageSrc: string;
  imageAlt: string;
  imageOnLeft?: boolean;
}

const pebFeatureData: FeatureSectionData[] = [
  {
    id: "peb-manufacturers",
    title: "Pre-Engineered Building Manufacturers in India: Indstaal Infrastructure",
    paragraphs: [
      "When it comes to modern construction, Pre-Engineered Buildings (PEB) are revolutionizing the industry with their efficiency, cost-effectiveness, and speedy installation. Among the leading pre-engineered building manufacturers in India, Indstaal Infrastructure stands out as a pioneer. Offering innovative solutions, Indstaal Infrastructure has been at the forefront of providing top-notch pre-engineered buildings for various commercial, industrial, and residential projects.",
    ],
    imageSrc: "/products/peb/peb-1.webp",
    imageAlt: "Pre-Engineered Building Manufacturers in India - Indstaal Infrastructure",
    imageOnLeft: false,
  },
  {
    id: "what-are-pebs",
    title: "So, what exactly is a pre-engineered building?",
    paragraphs: [
      "A pre-engineered building is a steel structure designed around the specific requirements of a project and fabricated in a controlled manufacturing environment. Its components are engineered and manufactured in advance, then transported and assembled on site. This makes construction faster and more streamlined while offering a durable and flexible solution for a wide range of applications.",
      "A typical PEB brings together engineered steel frames, roofing, wall systems and insulation, with each component designed to work as part of the complete structure. The result is a building tailored to its purpose while keeping construction efficient and controlled.",
    ],
    imageSrc: "/products/peb/peb-4.webp",
    imageAlt: "So, what exactly is a pre-engineered building?",
    imageOnLeft: true,
  },
  {
    id: "role-in-peb-manufacturing",
    title: "The Role of Indstaal Infrastructure in PEB Manufacturing",
    paragraphs: [
      "As one of the prominent PEB manufacturers in India, Indstaal Infrastructure is committed to delivering high-quality pre-engineered buildings that meet the needs of diverse industries. Their extensive experience in PEB construction allows them to offer comprehensive solutions, from designing to manufacturing and assembling pre-fabricated steel buildings.",
      "Indstaal's expertise lies in understanding the unique requirements of clients, ensuring that every PEB construction company delivers customized solutions that align with project specifications. Whether it's a manufacturing plant, warehouse, commercial complex, or residential building, Indstaal Infrastructure has the capacity to provide top-quality pre-engineered buildings that stand the test of time.",
    ],
    imageSrc: "/products/peb/peb-6.webp",
    imageAlt: "The Role of Indstaal Infrastructure in PEB Manufacturing",
    imageOnLeft: false,
  },
];

export default function PEBFeatureSections() {
  return (
    <div className="w-full bg-white flex flex-col">
      {pebFeatureData.map((section, idx) => (
        <section
          key={section.id}
          className={`w-full bg-white text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 ${
            idx === 0
              ? "pt-16 sm:pt-24 pb-12 sm:pb-16"
              : idx === pebFeatureData.length - 1
              ? "pt-12 sm:pt-16 pb-16 sm:pb-24"
              : "py-12 sm:py-16"
          }`}
        >
          <MotionWrapper
            className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-12 desktop:gap-16 items-center"
            direction={section.imageOnLeft ? "right" : "left"}
          >
            {/* Text Block */}
            <div
              className={`laptop:col-span-5 space-y-3.5 desktop:space-y-4 flex flex-col justify-center ${
                section.imageOnLeft ? "laptop:order-2" : "laptop:order-1"
              }`}
            >
              <h2 className="text-2xl sm:text-3xl laptop:text-[26px] desktop:text-[34px] font-light text-[#292C2D] tracking-tight leading-snug font-sans">
                {section.title}
              </h2>

              <div className="space-y-3 text-[#414141] font-light text-base sm:text-lg laptop:text-[1rem] desktop:text-[1.1rem] leading-relaxed">
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
            </div>

            {/* Image Block */}
            <div
              className={`laptop:col-span-7 relative w-full aspect-[612.25/345.27] rounded-md overflow-hidden group shadow-sm ${
                section.imageOnLeft ? "laptop:order-1" : "laptop:order-2"
              }`}
            >
              <Image
                src={section.imageSrc}
                alt={section.imageAlt}
                fill
                className="object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
          </MotionWrapper>
        </section>
      ))}
    </div>
  );
}
