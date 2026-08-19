"use client";

import MotionWrapper from "@/components/motion/MotionWrapper";

export interface ManufacturingUnit {
  id: number;
  unitNumber: string;
  name: string;
  address: string;
  locationTag: string;
}

const manufacturingUnits: ManufacturingUnit[] = [
  {
    id: 1,
    unitNumber: "UNIT 01",
    name: "PRE STEEL LLP (MANUFACTURING UNIT 1)",
    address: "536, Pali, Near Sachana, Ahmedabad, Gujarat",
    locationTag: "SACHANA, AHMEDABAD",
  },
  {
    id: 2,
    unitNumber: "UNIT 02",
    name: "PRE STEEL LLP (MANUFACTURING UNIT 2)",
    address:
      "Survey No. 882, Opp. Kamla Amrut Pharmaceutical, Nr Kamla Amrut Industrial Park, Village - Irana, Ta - Kadi, Gujarat - 382715",
    locationTag: "IRANA, KADI, GUJARAT",
  },
];

export default function InfraUnitsSection() {
  return (
    <section className="w-full bg-[#F7F7F5] text-[#292C2D] py-16 sm:py-24 px-6 sm:px-8 laptop:px-12 border-t border-[#292C2D]/10">
      <MotionWrapper className="max-w-8xl mx-auto w-full space-y-12" direction="up">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#292C2D]/10 pb-6">
          <div className="space-y-1.5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#414141] font-bold block">
              PLANT ADDRESSES & LOCATIONS
            </span>
            <h2 className="text-2xl sm:text-3xl laptop:text-4xl font-light text-[#292C2D] tracking-tight font-sans uppercase">
              OUR MANUFACTURING UNITS
            </h2>
          </div>
          <p className="font-sans text-xs sm:text-sm font-light text-[#414141] max-w-md">
            Heavy structural steel processing and PEB fabrication plants situated in prime industrial zones of Gujarat.
          </p>
        </div>

        {/* 2 Manufacturing Units Cards (No card border, soft subtle gold icon badge) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {manufacturingUnits.map((unit) => (
            <div
              key={unit.id}
              className="bg-white rounded-2xl p-8 sm:p-10 text-center flex flex-col items-center justify-between space-y-6 shadow-2xs"
            >
              <div className="space-y-6 flex flex-col items-center w-full">
                {/* Location Icon Badge (Soft gold background & border) */}
                <div className="w-16 h-16 rounded-full bg-[#C99F32]/10 border border-[#C99F32]/30 text-[#C99F32] flex items-center justify-center shadow-2xs shrink-0">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>

                {/* Location Tag Pill */}
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#414141] font-bold bg-[#292C2D]/5 px-3.5 py-1 rounded-full border border-[#292C2D]/10">
                  {unit.locationTag}
                </span>

                {/* Unit Name Title */}
                <h3 className="font-sans text-xl sm:text-2xl font-normal text-[#292C2D] tracking-tight uppercase max-w-sm">
                  {unit.name}
                </h3>

                {/* Full Address */}
                <p className="font-sans text-base font-light text-[#414141] leading-relaxed max-w-md">
                  {unit.address}
                </p>
              </div>
            </div>
          ))}
        </div>
      </MotionWrapper>
    </section>
  );
}
