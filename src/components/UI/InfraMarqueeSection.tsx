import Image from "next/image";

export interface InfraImageItem {
  id: string;
  src: string;
  alt: string;
}

const infraImages: InfraImageItem[] = [
  { id: "infra-5", src: "/infra/infra-5.webp", alt: "INDSTAAL Advanced Plasma Cutting Machine" },
  { id: "infra-1", src: "/infra/infra-1.webp", alt: "INDSTAAL Airless Tunnel Type Shot Blasting Machine" },
  { id: "infra-6", src: "/infra/infra-6.webp", alt: "INDSTAAL Heavy Duty Shearing Machine" },
  { id: "infra-4", src: "/infra/infra-4.webp", alt: "INDSTAAL Line 1 PHI & SAW Automatic Welding Machine" },
  { id: "infra-3", src: "/infra/infra-3.webp", alt: "INDSTAAL Line 2 PHI & SAW Automatic Welding Machine" },
  { id: "infra-7", src: "/infra/infra-7.webp", alt: "INDSTAAL Gutter Forming Machine" },
  { id: "infra-2", src: "/infra/infra-2.webp", alt: "INDSTAAL SSR Roll Forming Machine" },
];

export default function InfraMarqueeSection() {
  // Duplicate list twice for seamless 100% looping infinite marquee
  const marqueeList = [...infraImages, ...infraImages];

  return (
    <section
      aria-label="INDSTAAL Manufacturing Infrastructure Marquee"
      className="w-full bg-[#F7F7F5] py-10 sm:py-14 overflow-hidden"
    >
      <div className="relative w-full overflow-hidden">
        {/* Marquee Track */}
        <div className="animate-marquee flex items-center space-x-4 sm:space-x-6">
          {marqueeList.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="relative shrink-0 h-40 sm:h-52 laptop:h-60 aspect-[16/10] rounded-md sm:rounded-lg overflow-hidden bg-[#292C2D]/5 shadow-xs hover:shadow-md transition-all duration-300 group"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 640px) 260px, (max-width: 1024px) 340px, 400px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
