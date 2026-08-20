import Image from "next/image";
import MotionWrapper from "@/components/motion/MotionWrapper";

export interface FrameTypeItem {
  id: number;
  name: string;
  imageSrc: string;
}

export interface AccessoryItem {
  id: number;
  name: string;
  imageSrc: string;
}

export interface ColorProfileItem {
  id: number;
  name: string;
  imageSrc: string;
}

export interface SheetProfileItem {
  id: number;
  name: string;
  imageSrc: string;
}

const frameTypes: FrameTypeItem[] = [
  { id: 1, name: "Tapered Column Clear Span (TCCS)", imageSrc: "/assets/products/frames/frame-1.webp" },
  { id: 2, name: "Multi Gable (MG) I/II", imageSrc: "/assets/products/frames/frame-2.webp" },
  { id: 3, name: "Multi Span I", imageSrc: "/assets/products/frames/frame-3.webp" },
  { id: 4, name: "Clear Span with Crane", imageSrc: "/assets/products/frames/frame-4.webp" },
  { id: 5, name: "Multi Span II", imageSrc: "/assets/products/frames/frame-5.webp" },
  { id: 6, name: "Mono Slope", imageSrc: "/assets/products/frames/frame-6.webp" },
  { id: 7, name: "Multi Span III", imageSrc: "/assets/products/frames/frame-7.webp" },
  { id: 8, name: "Rafter System", imageSrc: "/assets/products/frames/frame-8.webp" },
  { id: 9, name: "Lean-To", imageSrc: "/assets/products/frames/frame-9.webp" },
  { id: 10, name: "Multi Span I with Crane & Mezzanine", imageSrc: "/assets/products/frames/frame-10.webp" },
];

const accessories: AccessoryItem[] = [
  { id: 1, name: "Ridgevent System", imageSrc: "/assets/products/accessories/accessories-1.webp" },
  { id: 2, name: "S-Type Louver Detail", imageSrc: "/assets/products/accessories/accessories-2.webp" },
  { id: 3, name: "Roof Monitor", imageSrc: "/assets/products/accessories/accessories-3.webp" },
  { id: 4, name: "Turbovent Fixing Detail", imageSrc: "/assets/products/accessories/accessories-4.webp" },
  { id: 5, name: "Gutter / Downspout Fixing to Wallpanel", imageSrc: "/assets/products/accessories/accessories-5.webp" },
  { id: 6, name: "Sky Lights and Wall Lights", imageSrc: "/assets/products/accessories/accessories-6.webp" },
];

const colorProfiles: ColorProfileItem[] = [
  { id: 1, name: "Sky Blue", imageSrc: "/assets/products/color/color-1.webp" },
  { id: 2, name: "Taurus Blue", imageSrc: "/assets/products/color/color-2.webp" },
  { id: 3, name: "Mist Green", imageSrc: "/assets/products/color/color-3.webp" },
  { id: 4, name: "Off White", imageSrc: "/assets/products/color/color-4.webp" },
  { id: 5, name: "Grey", imageSrc: "/assets/products/color/color-5.webp" },
  { id: 6, name: "Bare Galvalume", imageSrc: "/assets/products/color/color-6.webp" },
];

const sheetProfiles: SheetProfileItem[] = [
  { id: 1, name: "Deck Sheet Profile", imageSrc: "/assets/products/color/panel-1.webp" },
  { id: 2, name: "Standing Seam Sheet Profile", imageSrc: "/assets/products/color/panel-2.webp" },
  { id: 3, name: "Standing Seam Sheet Profile with Seaming", imageSrc: "/assets/products/color/panel-3.webp" },
  { id: 4, name: "HI-RIB Sheet Profile", imageSrc: "/assets/products/color/panel-4.webp" },
];

export default function PEBSpecificationsSection() {
  return (
    <div className="w-full bg-white text-[#292C2D] flex flex-col">
      {/* 1. STANDARD FRAME TYPES SECTION */}
      <section
        id="frames"
        className="w-full bg-white flex justify-center px-6 sm:px-8 laptop:px-12 py-16 sm:py-24 border-t border-[#292C2D]/15 scroll-mt-56"
      >
        <MotionWrapper className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-16 items-start" direction="up">
          {/* Left Column (4 cols): Sticky Section Header */}
          <div className="laptop:col-span-4 space-y-4 laptop:sticky laptop:top-56">
            <h2 className="text-3xl sm:text-4xl laptop:text-[42px] desktop:text-[46px] font-light text-[#292C2D] tracking-tight leading-[1.15] font-sans uppercase">
              Standard Frame Types
            </h2>
          </div>

          {/* Right Column (8 cols): Frame Cards Grid */}
          <div className="laptop:col-span-8 grid grid-cols-1 sm:grid-cols-2 desktop:grid-cols-2 gap-6 sm:gap-8">
            {frameTypes.map((frame) => (
              <div
                key={frame.id}
                className="bg-[#F7F7F5] border border-[#292C2D]/12 rounded-xl p-6 flex flex-col items-center justify-between transition-all duration-300 hover:border-[#292C2D]/40 hover:shadow-xs group"
              >
                <div className="relative w-full h-36 sm:h-40 flex items-center justify-center">
                  <Image
                    src={frame.imageSrc}
                    alt={frame.name}
                    fill
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                </div>
                <h3 className="text-base sm:text-lg font-light text-[#292C2D] tracking-tight text-center mt-4 font-sans leading-snug">
                  {frame.name}
                </h3>
              </div>
            ))}
          </div>
        </MotionWrapper>
      </section>

      {/* 2. ACCESSORIES SECTION */}
      <section
        id="accessories"
        className="w-full bg-[#F7F7F5] flex justify-center px-6 sm:px-8 laptop:px-12 py-16 sm:py-24 border-t border-[#292C2D]/15 scroll-mt-56"
      >
        <MotionWrapper className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-16 items-start" direction="up">
          {/* Left Column (4 cols): Sticky Section Header */}
          <div className="laptop:col-span-4 space-y-4 laptop:sticky laptop:top-56">
            <h2 className="text-3xl sm:text-4xl laptop:text-[42px] desktop:text-[46px] font-light text-[#292C2D] tracking-tight leading-[1.15] font-sans uppercase">
              Accessories
            </h2>
          </div>

          {/* Right Column (8 cols): Accessories Grid */}
          <div className="laptop:col-span-8 grid grid-cols-1 sm:grid-cols-2 desktop:grid-cols-3 gap-6 sm:gap-8">
            {accessories.map((acc) => (
              <div
                key={acc.id}
                className="bg-white border border-[#292C2D]/12 rounded-xl p-6 flex flex-col items-center justify-between transition-all duration-300 hover:border-[#292C2D]/40 hover:shadow-xs group"
              >
                <div className="relative w-full h-44 sm:h-48 rounded-lg overflow-hidden bg-[#F7F7F5]">
                  <Image
                    src={acc.imageSrc}
                    alt={acc.name}
                    fill
                    className="object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <h3 className="text-base font-light text-[#292C2D] tracking-tight text-center mt-4 font-sans leading-snug">
                  {acc.name}
                </h3>
              </div>
            ))}
          </div>
        </MotionWrapper>
      </section>

      {/* 3. ROOFING AND WALL PANEL SECTION */}
      <section
        id="panels"
        className="w-full bg-white flex justify-center px-6 sm:px-8 laptop:px-12 py-16 sm:py-24 border-t border-[#292C2D]/15 scroll-mt-56"
      >
        <MotionWrapper className="max-w-8xl w-full grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-16 items-start" direction="up">
          {/* Left Column (4 cols): Sticky Section Header */}
          <div className="laptop:col-span-4 space-y-4 laptop:sticky laptop:top-56">
            <h2 className="text-3xl sm:text-4xl laptop:text-[42px] desktop:text-[46px] font-light text-[#292C2D] tracking-tight leading-[1.15] font-sans uppercase">
              Roofing and Wall Panel
            </h2>
          </div>

          {/* Right Column (8 cols): Sheet Profiles & Color Options */}
          <div className="laptop:col-span-8 space-y-14 sm:space-y-16">
            {/* Subsection A: Cladding Sheet Profiles */}
            <div className="space-y-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-[#292C2D] border-b border-[#292C2D]/15 pb-3">
                SHEET PROFILES & DECKING
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {sheetProfiles.map((panel) => (
                  <div
                    key={panel.id}
                    className="bg-[#F7F7F5] border border-[#292C2D]/12 rounded-xl p-5 flex flex-col items-center transition-all duration-300 hover:border-[#292C2D]/40 group"
                  >
                    <div className="relative w-full h-36 flex items-center justify-center">
                      <Image
                        src={panel.imageSrc}
                        alt={panel.name}
                        fill
                        className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 25vw"
                      />
                    </div>
                    <h4 className="text-sm sm:text-base font-light text-[#292C2D] text-center mt-3 font-sans">
                      {panel.name}
                    </h4>
                  </div>
                ))}
              </div>
            </div>

            {/* Subsection B: Color Profile Palette */}
            <div className="space-y-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-[#292C2D] border-b border-[#292C2D]/15 pb-3">
                STANDARD COLOR OPTIONS
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {colorProfiles.map((color) => (
                  <div
                    key={color.id}
                    className="bg-[#F7F7F5] border border-[#292C2D]/12 rounded-xl p-4 flex flex-col items-center transition-all duration-300 hover:border-[#292C2D]/40 group"
                  >
                    <div className="relative w-full aspect-[4/3] rounded-md overflow-hidden bg-white">
                      <Image
                        src={color.imageSrc}
                        alt={color.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 50vw, 15vw"
                      />
                    </div>
                    <h4 className="text-xs sm:text-sm font-light text-[#292C2D] text-center mt-3 font-sans">
                      {color.name}
                    </h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionWrapper>
      </section>
    </div>
  );
}
