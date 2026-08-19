"use client";

import { useState } from "react";
import MotionWrapper from "@/components/motion/MotionWrapper";
import ProjectCard from "./ProjectCard";
import { projectsData } from "@/data/projectsData";

const categories = [
  { label: "All Projects", value: "all" },
  { label: "Manufacturing", value: "manufacturing" },
  { label: "Warehouse", value: "warehouse" },
  { label: "Gold", value: "gold" },
];

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredProjects =
    activeTab === "all"
      ? projectsData
      : projectsData.filter((p) => p.category.toLowerCase() === activeTab.toLowerCase());

  return (
    <section className="w-full bg-white text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-16 sm:py-24">
      <MotionWrapper className="max-w-8xl w-full space-y-12 sm:space-y-16" direction="up">
        {/* 1. CATEGORY FILTER TABS BAR (CENTERED) */}
        <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 border-b border-[#292C2D]/15 pb-4">
          {categories.map((tab) => {
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-mono tracking-wider uppercase font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#292C2D] text-white shadow-xs"
                    : "bg-[#F7F7F5] text-[#414141] hover:bg-[#292C2D]/10 hover:text-[#292C2D]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 2. PROJECT CARDS GRID (2 Columns Desktop & Tablet, 1 Column Mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 laptop:grid-cols-2 gap-8 sm:gap-10">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>

        {/* Empty Fallback State */}
        {filteredProjects.length === 0 && (
          <div className="py-20 text-center text-[#414141] font-sans font-light">
            No projects found in this category.
          </div>
        )}
      </MotionWrapper>
    </section>
  );
}
