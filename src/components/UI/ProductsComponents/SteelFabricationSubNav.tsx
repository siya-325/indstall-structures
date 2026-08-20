"use client";

import React, { useState, useEffect, useRef } from "react";

export interface NavItem {
  id: string;
  number: string;
  label: string;
}

const navItems: NavItem[] = [
  { id: "why-choose", number: "01", label: "Why Choose Indstaal" },
  { id: "advantages", number: "02", label: "Advantages" },
  { id: "applications", number: "03", label: "Applications of Steel Fabrication" },
];

export default function SteelFabricationSubNav() {
  const [activeSection, setActiveSection] = useState<string>("why-choose");
  const [isHeaderVisible, setIsHeaderVisible] = useState<boolean>(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrollingDown = currentScrollY > lastScrollY.current;

      if (currentScrollY <= 50) {
        setIsHeaderVisible(true);
      } else if (isScrollingDown) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }

      const scrollPosition = currentScrollY + 300;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const section = document.getElementById(navItems[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = isHeaderVisible ? -220 : -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div
      id="section-subnav-container"
      className={`sticky z-30 w-full bg-[#F4F4F2] border-y border-[#292C2D]/12 py-3.5 shadow-sm transition-[top] duration-300 ease-out ${
        isHeaderVisible ? "top-[72px] sm:top-[84px] lg:top-[120px] desktop:top-[124px]" : "top-0"
      }`}
    >
      <div className="max-w-8xl mx-auto px-6 sm:px-8 laptop:px-12 flex items-center justify-start overflow-x-auto no-scrollbar space-x-3 sm:space-x-4">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`shrink-0 rounded-md px-5 sm:px-6 py-2.5 text-xs sm:text-sm font-sans tracking-wide transition-all duration-200 cursor-pointer flex items-center space-x-2.5 font-light ${
                isActive
                  ? "bg-white text-[#292C2D] border border-[#292C2D]/35 shadow-xs"
                  : "bg-white/80 text-[#414141] hover:bg-white hover:text-[#292C2D] border border-transparent shadow-2xs"
              }`}
            >
              <span className={`font-mono text-xs font-normal ${isActive ? "text-[#C99F32]" : "text-[#414141]/60"}`}>
                {item.number}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
