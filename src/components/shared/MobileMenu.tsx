"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
  isAboutActive: boolean;
  isProductsActive: boolean;
}

export default function MobileMenu({
  isOpen,
  onClose,
  pathname,
  isAboutActive,
  isProductsActive,
}: MobileMenuProps) {
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  // Close accordion states when mobile menu opens/closes
  useEffect(() => {
    if (!isOpen) {
      setMobileAboutOpen(false);
      setMobileProductsOpen(false);
    }
  }, [isOpen]);

  useEffect(() => {
    onClose();
  }, [pathname]);

  if (!isOpen) return null;

  return (
    <div className="fixed top-24 left-4 right-4 sm:left-8 sm:right-8 max-h-[calc(100vh-7.5rem)] z-50 bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-200">
      <div className="w-full max-h-[calc(100vh-7.5rem)] bg-white text-slate-900 p-6 sm:p-8 overflow-y-auto overscroll-y-contain">
        <div className="max-w-4xl mx-auto flex flex-col space-y-1 font-light text-slate-800 text-lg sm:text-xl">

          {/* Mobile About Accordion */}
          <div className="border-b border-slate-100">
            <button
              onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
              className="flex items-center justify-between w-full py-4 text-left group hover:text-slate-600 transition-colors"
            >
              <span className={isAboutActive ? "font-light text-slate-400 opacity-60" : "font-light text-slate-900"}>
                About us
              </span>
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-200 ${mobileAboutOpen ? "rotate-180 text-slate-700" : "text-slate-400 group-hover:text-slate-600"
                  }`}
              />
            </button>
            {mobileAboutOpen && (
              <div className="pl-4 pb-4 space-y-3 text-base text-slate-600 font-light border-l-2 border-slate-200 ml-2">
                <Link
                  href="/about"
                  onClick={onClose}
                  className={`block py-1 transition-colors ${pathname === "/about" ? "font-light text-slate-400 opacity-60 pointer-events-none" : "text-slate-800 hover:text-slate-600"}`}
                >
                  Our Company
                </Link>
                <Link
                  href="/about/csr"
                  onClick={onClose}
                  className={`block py-1 transition-colors ${pathname === "/about/csr" ? "font-light text-slate-400 opacity-60 pointer-events-none" : "text-slate-800 hover:text-slate-600"}`}
                >
                  CSR Initiatives
                </Link>
                <Link
                  href="/about/journey"
                  onClick={onClose}
                  className={`block py-1 transition-colors ${pathname === "/about/journey" ? "font-light text-slate-400 opacity-60 pointer-events-none" : "text-slate-800 hover:text-slate-600"}`}
                >
                  Our Journey
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Our Infra */}
          <Link
            href="/our-infra"
            onClick={onClose}
            className={`flex items-center justify-between py-4 border-b border-slate-100 transition-colors group ${
              pathname === "/our-infra" ? "pointer-events-none" : ""
            }`}
          >
            <span className={pathname === "/our-infra" ? "font-light text-slate-400 opacity-60" : "font-light text-slate-900 group-hover:text-slate-600"}>
              Our Infra
            </span>
          </Link>

          {/* Mobile Products Accordion */}
          <div className="border-b border-slate-100">
            <button
              onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
              className="flex items-center justify-between w-full py-4 text-left group hover:text-slate-600 transition-colors"
            >
              <span className={isProductsActive ? "font-light text-slate-400 opacity-60" : "font-light text-slate-900"}>
                Products
              </span>
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-200 ${mobileProductsOpen ? "rotate-180 text-slate-700" : "text-slate-400 group-hover:text-slate-600"
                  }`}
              />
            </button>
            {mobileProductsOpen && (
              <div className="pl-4 pb-4 space-y-3 text-base text-slate-600 font-light border-l-2 border-slate-200 ml-2">
                <Link
                  href="/products/peb"
                  onClick={onClose}
                  className={`block py-1 transition-colors ${pathname === "/products/peb" ? "font-light text-slate-400 opacity-60 pointer-events-none" : "text-slate-800 hover:text-slate-600"}`}
                >
                  Pre-Engineered Buildings (PEB)
                </Link>
                <Link
                  href="/products/steel-fabrication"
                  onClick={onClose}
                  className={`block py-1 transition-colors ${pathname === "/products/steel-fabrication" ? "font-light text-slate-400 opacity-60 pointer-events-none" : "text-slate-800 hover:text-slate-600"}`}
                >
                  Steel Fabrication
                </Link>
                <Link
                  href="/products/steel-girder"
                  onClick={onClose}
                  className={`block py-1 transition-colors ${pathname === "/products/steel-girder" ? "font-light text-slate-400 opacity-60 pointer-events-none" : "text-slate-800 hover:text-slate-600"}`}
                >
                  Steel Girder
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Projects */}
          <Link
            href="/projects"
            onClick={onClose}
            className={`flex items-center justify-between py-4 border-b border-slate-100 transition-colors group ${
              pathname === "/projects" ? "pointer-events-none" : ""
            }`}
          >
            <span className={pathname === "/projects" ? "font-light text-slate-400 opacity-60" : "font-light text-slate-900 group-hover:text-slate-600"}>
              Projects
            </span>
          </Link>

          {/* Mobile RDSO Vendor */}
          <Link
            href="/rdsovendor"
            onClick={onClose}
            className={`flex items-center justify-between py-4 border-b border-slate-100 transition-colors group ${
              pathname === "/rdsovendor" ? "pointer-events-none" : ""
            }`}
          >
            <span className={pathname === "/rdsovendor" ? "font-light text-slate-400 opacity-60" : "font-light text-slate-900 group-hover:text-slate-600"}>
              RDSO Vendor
            </span>
          </Link>

          {/* Mobile Blog */}
          <Link
            href="/blog"
            onClick={onClose}
            className={`flex items-center justify-between py-4 border-b border-slate-100 transition-colors group ${
              pathname.startsWith("/blog") ? "pointer-events-none" : ""
            }`}
          >
            <span className={pathname.startsWith("/blog") ? "font-light text-slate-400 opacity-60" : "font-light text-slate-900 group-hover:text-slate-600"}>
              Blog
            </span>
          </Link>

          {/* Mobile Contact */}
          <Link
            href="/contact"
            onClick={onClose}
            className={`flex items-center justify-between py-4 border-b border-slate-100 transition-colors group ${
              pathname === "/contact" ? "pointer-events-none" : ""
            }`}
          >
            <span className={pathname === "/contact" ? "font-light text-slate-400 opacity-60" : "font-light text-slate-900 group-hover:text-slate-600"}>
              Contact
            </span>
          </Link>
        </div>

        {/* Sub-utility Footer Links (ArcelorMittal Reference Monospace Style) */}
        <div className="pt-6 mt-2 space-y-3 font-mono text-xs tracking-widest text-slate-500 uppercase">
          <Link
            href="/contact"
            onClick={onClose}
            className="flex items-center justify-between py-2 border-b border-slate-100 hover:text-slate-900 transition-colors group"
          >
            <span>PRIVACY POLICY</span>
          </Link>
          <a
            href="tel:+919408006644"
            className="flex items-center justify-between py-2 border-b border-slate-100 hover:text-slate-900 transition-colors group"
          >
            <span>PHONE</span>
          </a>
          <a
            href="https://www.linkedin.com/company/indstaal/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between py-2 border-b border-slate-100 hover:text-slate-900 transition-colors group"
          >
            <span>LINKEDIN</span>
          </a>
          <Link
            href="/contact"
            onClick={onClose}
            className="flex items-center justify-between py-2 hover:text-slate-900 transition-colors group"
          >
            <span>LOCATION</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
