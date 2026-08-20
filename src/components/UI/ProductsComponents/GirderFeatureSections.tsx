import Image from "next/image";
import MotionWrapper from "@/components/motion/MotionWrapper";

export default function GirderFeatureSections() {
  return (
    <div className="w-full bg-white text-[#292C2D]">
      {/* 1. Steel Girder Bridge in India: A Modern Approach to Infrastructure */}
      <section className="w-full flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-10 sm:py-14">
        <MotionWrapper className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-12 desktop:gap-16 items-center" direction="up">
          {/* Left Column: Content (5 out of 12 columns) */}
          <div className="laptop:col-span-5 space-y-3.5 desktop:space-y-4 flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl laptop:text-[26px] desktop:text-[34px] font-light text-[#292C2D] tracking-tight leading-snug font-sans">
              Steel Girder Bridge in India: A Modern Approach to Infrastructure
            </h2>
            <div className="space-y-3 text-[#414141] font-light text-base sm:text-lg laptop:text-[1rem] desktop:text-[1.1rem] leading-relaxed font-sans">
              <p>
                In the evolving world of civil engineering, the steel girder bridge is one of the most widely used structures for connecting two landmasses over water, valleys, or roads. Known for its strength, durability, and cost-efficiency, steel girder bridge construction has become an essential component of modern infrastructure in India. These bridges are a perfect solution for various transportation needs, ranging from railways to highways, and even for pedestrian access.
              </p>
            </div>
          </div>

          {/* Right Column: Image (7 out of 12 columns) */}
          <div className="laptop:col-span-7 relative w-full aspect-[612.25/345.27] rounded-md overflow-hidden group shadow-sm border border-[#292C2D]/10 bg-[#F7F7F5]">
            <Image
              src="/products/steel-girder/steel-girder-2.webp"
              alt="Steel Girder Bridge in India"
              fill
              className="object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
        </MotionWrapper>
      </section>

      {/* 2. What is a Steel Girder Bridge? */}
      <section className="w-full flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-10 sm:py-14">
        <MotionWrapper className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-12 desktop:gap-16 items-center" direction="up">
          {/* Left Column: Image (7 out of 12 columns) */}
          <div className="laptop:col-span-7 relative w-full aspect-[612.25/345.27] rounded-md overflow-hidden group shadow-sm border border-[#292C2D]/10 bg-[#F7F7F5] order-2 laptop:order-1">
            <Image
              src="/products/steel-girder/steel-bridge.webp"
              alt="What is a Steel Girder Bridge"
              fill
              className="object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>

          {/* Right Column: Content (5 out of 12 columns) */}
          <div className="laptop:col-span-5 space-y-3.5 desktop:space-y-4 flex flex-col justify-center order-1 laptop:order-2">
            <h2 className="text-2xl sm:text-3xl laptop:text-[26px] desktop:text-[34px] font-light text-[#292C2D] tracking-tight leading-snug font-sans">
              What is a Steel Girder Bridge?
            </h2>
            <div className="space-y-3 text-[#414141] font-light text-base sm:text-lg laptop:text-[1rem] desktop:text-[1.1rem] leading-relaxed font-sans">
              <p>
                A steel girder bridge is a type of bridge that uses steel girders (horizontal beams) to support the deck and allow vehicles, trains, and pedestrians to cross over obstacles like rivers, roads, or valleys. Steel girders are known for their high tensile strength, which makes them ideal for spanning long distances without the need for excessive support structures.
              </p>
              <p>
                The steel girder bridge design typically involves the use of large steel beams to bear the load of the traffic above. These beams are placed in parallel lines, spaced evenly to distribute weight efficiently. The design can vary depending on the requirements, location, and load-bearing capacity of the bridge.
              </p>
            </div>
          </div>
        </MotionWrapper>
      </section>
    </div>
  );
}
