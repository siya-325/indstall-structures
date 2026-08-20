import Image from "next/image";
import MotionWrapper from "@/components/motion/MotionWrapper";

export default function GirderFeatureSection() {
  return (
    <section className="w-full bg-white text-[#292C2D] py-16 sm:py-24 px-6 sm:px-8 laptop:px-12 border-b border-[#292C2D]/12">
      <div className="max-w-8xl mx-auto">
        <MotionWrapper className="grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-16 items-center" direction="up">
          {/* Left Column (5 cols): High-Resolution Industrial Feature Graphic */}
          <div className="laptop:col-span-5 relative w-full h-[320px] sm:h-[420px] laptop:h-[480px] rounded-xl overflow-hidden shadow-xs border border-[#292C2D]/10 bg-[#F7F7F5]">
            <Image
              src="/products/steel-girder/steel-bridge.webp"
              alt="Steel Girder Bridge Engineering & Structural Steel Fabrication"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          {/* Right Column (7 cols): Content & Typography */}
          <div className="laptop:col-span-7 space-y-6">
            <h2 className="text-3xl sm:text-4xl laptop:text-[40px] font-light text-[#292C2D] tracking-tight leading-tight font-sans">
              What is a Steel Girder Bridge?
            </h2>
            <div className="space-y-4 text-base sm:text-lg font-light text-[#414141] leading-relaxed font-sans">
              <p>
                A steel girder bridge is a type of bridge that uses steel girders (horizontal beams) to support the deck and allow vehicles, trains, and pedestrians to cross over obstacles like rivers, roads, or valleys. Steel girders are known for their high tensile strength, which makes them ideal for spanning long distances without the need for excessive support structures.
              </p>
              <p>
                The steel girder bridge design typically involves the use of large steel beams to bear the load of the traffic above. These beams are placed in parallel lines, spaced evenly to distribute weight efficiently. The design can vary depending on the requirements, location, and load-bearing capacity of the bridge.
              </p>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
