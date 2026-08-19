"use client";

import { infraFacilities } from "@/data/infraData";
import MotionWrapper from "@/components/motion/MotionWrapper";

export default function InfraFacilitiesSection() {
  return (
    <section className="w-full bg-white text-[#292C2D] py-16 sm:py-24 px-6 sm:px-8 laptop:px-12">
      <MotionWrapper className="max-w-8xl mx-auto w-full space-y-16" direction="up">
        {/* Section Header */}
        <div className="flex flex-col laptop:flex-row laptop:items-end justify-between gap-6 border-b border-[#292C2D]/10 pb-8">
          <div className="space-y-3 max-w-3xl">
            <h2 className="text-3xl sm:text-4xl laptop:text-5xl font-light text-[#292C2D] tracking-tight font-sans uppercase">
              OUR MANUFACTURING FACILITIES
            </h2>
            <p className="text-base sm:text-lg font-light text-[#414141] leading-relaxed font-sans">
              State-of-the-art production plants equipped with automated machinery, CNC processing, high-tonnage welders, and quality control systems.
            </p>
          </div>

          <div className="flex items-center space-x-6 shrink-0 font-mono text-xs text-[#414141] font-semibold tracking-wider uppercase border-l laptop:border-l border-[#292C2D]/15 pl-6">
            <div>
              <span className="text-2xl font-light text-[#292C2D] block">110,000+</span>
              <span>MT TOTAL CAPACITY</span>
            </div>
            <div>
              <span className="text-2xl font-light text-[#292C2D] block">3</span>
              <span>PLANT UNITS</span>
            </div>
          </div>
        </div>

        {/* Facilities List Rows */}
        <div className="space-y-6">
          {infraFacilities.map((facility) => (
            <div
              key={facility.id}
              className="bg-[#F7F7F5] border border-[#292C2D]/12 rounded-2xl p-8 sm:p-10 transition-all duration-300 hover:border-[#292C2D]/30 hover:shadow-xs group"
            >
              <div className="grid grid-cols-1 laptop:grid-cols-12 gap-8 items-start">
                {/* Left Metadata Column (4 out of 12 cols) */}
                <div className="laptop:col-span-4 space-y-3">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#414141] font-bold block">
                    {facility.name}
                  </span>
                  <div className="inline-flex items-center px-3.5 py-1.5 bg-[#292C2D] text-white font-mono text-xs uppercase tracking-wider rounded-full font-semibold shadow-2xs group-hover:bg-black transition-colors">
                    {facility.badge}
                  </div>
                </div>

                {/* Right Content Column (8 out of 12 cols) */}
                <div className="laptop:col-span-8 space-y-3">
                  <h3 className="text-xl sm:text-2xl font-light text-[#292C2D] tracking-tight uppercase leading-snug font-sans group-hover:text-black transition-colors">
                    {facility.capacityTitle}
                  </h3>
                  <p className="text-base sm:text-lg font-light text-[#414141] leading-relaxed font-sans">
                    {facility.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </MotionWrapper>
    </section>
  );
}
