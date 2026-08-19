"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface DropdownLinkItem {
  label: string;
  href: string;
}

interface NavDropdownProps {
  isOpen: boolean;
  title: string;
  description: string;
  ctaText?: string;
  ctaHref: string;
  links: DropdownLinkItem[];
  positionClass?: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export default function NavDropdown({
  isOpen,
  title,
  description,
  ctaText = "VIEW SECTION",
  ctaHref,
  links,
  positionClass = "left-1/2 -translate-x-1/2 w-[900px]",
  onMouseEnter,
  onMouseLeave,
}: NavDropdownProps) {
  if (!isOpen) return null;

  return (
    <div
      key={title}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`absolute top-full mt-2.5 ${positionClass} max-w-[calc(100vw-3rem)] bg-white text-slate-800 rounded-3xl shadow-2xl border border-slate-200/80 p-10 z-50 animate-dropdown`}
    >
      <div className="grid grid-cols-12 gap-10 items-center">
        {/* Column 1 (Left Overview Section) */}
        <div className="col-span-7 space-y-5 pr-4">
          <h3 className="text-4xl font-light text-[#E85B32] tracking-tight font-sans">
            {title}
          </h3>
          <p className="text-lg sm:text-xl font-light text-slate-700 leading-relaxed">
            {description}
          </p>
          <div className="pt-2">
            <Link
              href={ctaHref}
              className="inline-flex items-center space-x-2.5 border border-[#E85B32] text-[#E85B32] text-xs sm:text-sm font-mono tracking-widest uppercase py-2.5 px-6 rounded-full hover:bg-[#E85B32] hover:text-white transition-all shadow-sm"
            >
              <span>{ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Column 2 (Right Links List) */}
        <div className="col-span-5 space-y-3 border-l border-slate-100 pl-8">
          {links.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              className="group/item flex items-center justify-between px-5 py-4 rounded-2xl hover:bg-[#EFEFEC] text-lg sm:text-xl font-light text-slate-800 hover:text-[#E85B32] transition-all"
            >
              <span>{link.label}</span>
              <ArrowRight className="w-5 h-5 text-slate-400 opacity-0 group-hover/item:opacity-100 group-hover/item:text-[#E85B32] group-hover/item:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
