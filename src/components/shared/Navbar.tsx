"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/shared/Logo";
import MobileMenu from "@/components/shared/MobileMenu";
import NavDropdown from "@/components/shared/NavDropdown";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLHeadElement | null>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isSectionNavActive, setIsSectionNavActive] = useState(false);
  const [activeMenu, setActiveMenu] = useState<"about" | "products" | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastScrollY = useRef(0);

  // 1. Scroll Handler (ArcelorMittal Scroll Dynamic Header)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrollingDown = currentScrollY > lastScrollY.current;

      if (currentScrollY <= 0) {
        // At absolute top: visible and transparent
        setIsVisible(true);
        setIsScrolled(false);
      } else if (isScrollingDown) {
        // Scrolling down: hide header and keep it transparent (no dark flash while sliding out!)
        setIsVisible(false);
        setIsScrolled(false);
        setActiveMenu(null);
      } else {
        // Scrolling up: reveal header and show dark background if past 50px
        setIsVisible(true);
        if (currentScrollY > 50) {
          setIsScrolled(true);
        } else {
          setIsScrolled(false);
        }
      }

      // Check if user has reached a specification subnav section
      const subNavSection =
        document.getElementById("section-subnav-container") ||
        document.getElementById("frames") ||
        document.getElementById("benefits");
      if (subNavSection) {
        const triggerPoint = subNavSection.offsetTop - 200;
        if (currentScrollY >= triggerPoint) {
          setIsSectionNavActive(true);
        } else {
          setIsSectionNavActive(false);
        }
      } else {
        setIsSectionNavActive(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Outside Click & Escape Key Handlers
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // 3. Reset states on route change
  useEffect(() => {
    setActiveMenu(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  // 4. Prevent background scrolling when mega menu or mobile menu is active
  useEffect(() => {
    if (activeMenu !== null || mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeMenu, mobileMenuOpen]);

  // Click Handlers for Dropdowns
  const handleMenuToggle = (menu: "about" | "products") => {
    setActiveMenu((prev) => (prev === menu ? null : menu));
  };

  const isAboutActive = pathname.startsWith("/about");
  const isProductsActive = pathname.startsWith("/products");

  return (
    <>
      {/* Translucent & Blurred Dark Backdrop when Mega Menu or Mobile Menu is open */}
      {(activeMenu !== null || mobileMenuOpen) && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-40 transition-all duration-300 animate-fadeIn"
          onClick={() => {
            setActiveMenu(null);
            setMobileMenuOpen(false);
          }}
          aria-hidden="true"
        />
      )}

      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        } ${
          activeMenu !== null || mobileMenuOpen
            ? "bg-black shadow-2xl"
            : isSectionNavActive
            ? "bg-[#414141] border-b border-white/10 shadow-md"
            : isScrolled
            ? "bg-[#000000bf] backdrop-blur-[1px] shadow-2xl"
            : "bg-transparent"
        }`}
      >
        {/* Header Container: Expanded Full-Width Layout */}
        <div className="w-full px-6 sm:px-10 lg:px-12 xl:px-16 py-3 sm:py-4 flex justify-between items-center">

          {/* LEFT COLUMN: Prominent Brand Logo */}
          <Link href="/" className="flex items-center group shrink-0 pr-4 lg:pr-8 py-1" onClick={() => setActiveMenu(null)}>
            <Logo className="h-12 sm:h-14 lg:h-16 w-auto group-hover:opacity-95 transition-opacity" lightText={true} />
          </Link>

          {/* RIGHT COLUMN: Utility Bar (Top Right) + Main Navigation Bar (Bottom Right) */}
          <div className="flex flex-col items-end space-y-2.5 sm:space-y-3">

            {/* 1. UTILITY BAR (Top Right - Appears only alongside Desktop Main Nav) */}
            <div className="hidden lg:inline-flex items-center space-x-5 md:space-x-6 bg-[#00000066] rounded-md px-6 py-2 text-xs font-mono tracking-widest text-white/90 uppercase shadow-md">
              <Link href="/contact" className="hover:text-white hover:underline underline-offset-4 transition-all" onClick={() => setActiveMenu(null)}>
                Privacy Policy
              </Link>
              <span className="w-1 h-1 rounded-full bg-white/40 shrink-0" />
              <a href="tel:+919408006644" className="hover:text-white hover:underline underline-offset-4 transition-all" onClick={() => setActiveMenu(null)}>
                Phone
              </a>
              <span className="w-1 h-1 rounded-full bg-white/40 shrink-0" />
              <a
                href="https://www.linkedin.com/company/indstaal/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline underline-offset-4 transition-all"
                onClick={() => setActiveMenu(null)}
              >
                LinkedIn
              </a>
              <span className="w-1 h-1 rounded-full bg-white/40 shrink-0" />
              <Link href="/contact" className="hover:text-white hover:underline underline-offset-4 transition-all" onClick={() => setActiveMenu(null)}>
                Location
              </Link>
            </div>

            {/* 2. MAIN NAVIGATION BAR (Bottom Right) */}
            <div className="flex items-center">
              <nav className="hidden lg:flex items-center space-x-7 xl:space-x-8 text-base xl:text-lg font-normal tracking-wide text-white">

                {/* ABOUT (Triggers Floating Light Dropdown on Click) */}
                <div className="relative py-2 group">
                  <button
                    type="button"
                    onClick={() => handleMenuToggle("about")}
                    className={`relative flex items-center space-x-1.5 py-1 text-white transition-colors ${
                      activeMenu === "about" || isAboutActive ? "font-semibold" : "text-white/90 group-hover:text-white"
                    }`}
                  >
                    <span>About</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        activeMenu === "about" ? "rotate-180 text-white" : "text-white/60"
                      }`}
                    />
                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] bg-white transition-all duration-300 ease-out ${
                        activeMenu === "about" || isAboutActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </button>

                  {/* Floating Light Dropdown Panel matching Reference */}
                  <NavDropdown
                    isOpen={activeMenu === "about"}
                    title="About us"
                    description="Meet one of India's leading structural steel & infrastructure engineering leaders. Building sustainable steel structures for progress."
                    ctaHref="/about"
                    positionClass="left-0 -translate-x-32 sm:-translate-x-44 lg:-translate-x-36  xl:-translate-x-28 translate-y-6 w-[880px]"
                    links={[
                      { label: "Our Company", href: "/about" },
                      { label: "CSR Initiatives", href: "/about/csr" },
                      { label: "Our Journey", href: "/about/journey" },
                    ]}
                  />
                </div>

                {/* OUR INFRA */}
                <Link
                  href="/our-infra"
                  onClick={() => setActiveMenu(null)}
                  className={`relative py-1 text-white transition-colors group ${
                    pathname === "/our-infra" ? "font-semibold" : "text-white/90 group-hover:text-white"
                  }`}
                >
                  <span>Our Infra</span>
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-white transition-all duration-300 ease-out ${
                      pathname === "/our-infra" ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>

                {/* PRODUCTS (Triggers Floating Light Dropdown on Click) */}
                <div className="relative py-2 group">
                  <button
                    type="button"
                    onClick={() => handleMenuToggle("products")}
                    className={`relative flex items-center space-x-1.5 py-1 text-white transition-colors ${
                      activeMenu === "products" || isProductsActive ? "font-semibold" : "text-white/90 group-hover:text-white"
                    }`}
                  >
                    <span>Products</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        activeMenu === "products" ? "rotate-180 text-white" : "text-white/60"
                      }`}
                    />
                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] bg-white transition-all duration-300 ease-out ${
                        activeMenu === "products" || isProductsActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </button>

                  {/* Floating Light Dropdown Panel matching Reference */}
                  <NavDropdown
                    isOpen={activeMenu === "products"}
                    title="Our Products"
                    description="Discover our comprehensive portfolio of Pre-Engineered Buildings, heavy industrial steel fabrications, and highway bridge girders."
                    ctaHref="/products/peb"
                    positionClass="left-1/2 -translate-x-1/2 translate-y-6 w-[920px]"
                    links={[
                      { label: "Pre-Engineered Buildings", href: "/products/peb" },
                      { label: "Steel Fabrication", href: "/products/steel-fabrication" },
                      { label: "Steel Girders", href: "/products/steel-girder" },
                    ]}
                  />
                </div>

                {/* PROJECTS */}
                <Link
                  href="/projects"
                  onMouseEnter={() => setActiveMenu(null)}
                  className={`relative py-1 text-white transition-colors group ${
                    pathname === "/projects" ? "font-semibold" : "text-white/90 group-hover:text-white"
                  }`}
                >
                  <span>Projects</span>
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-white transition-all duration-300 ease-out ${
                      pathname === "/projects" ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>

                {/* RDSO VENDOR */}
                <Link
                  href="/rdsovendor"
                  onMouseEnter={() => setActiveMenu(null)}
                  className={`relative py-1 text-white transition-colors group whitespace-nowrap ${
                    pathname === "/rdsovendor" ? "font-semibold" : "text-white/90 group-hover:text-white"
                  }`}
                >
                  <span>RDSO Vendor</span>
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-white transition-all duration-300 ease-out ${
                      pathname === "/rdsovendor" ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>

                {/* BLOG */}
                <Link
                  href="/blog"
                  onMouseEnter={() => setActiveMenu(null)}
                  className={`relative py-1 text-white transition-colors group ${
                    pathname.startsWith("/blog") ? "font-semibold" : "text-white/90 group-hover:text-white"
                  }`}
                >
                  <span>Blog</span>
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-white transition-all duration-300 ease-out ${
                      pathname.startsWith("/blog") ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>

                {/* CONTACT */}
                <Link
                  href="/contact"
                  onMouseEnter={() => setActiveMenu(null)}
                  className={`relative py-1 text-white transition-colors group ${
                    pathname === "/contact" ? "font-semibold" : "text-white/90 group-hover:text-white"
                  }`}
                >
                  <span>Contact</span>
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-white transition-all duration-300 ease-out ${
                      pathname === "/contact" ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>

              </nav>

              {/* Mobile Menu Button */}
              <div className="flex lg:hidden items-center">
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 text-white hover:text-[#C99F32] focus:outline-none transition-colors"
                  aria-label="Toggle navigation menu"
                >
                  {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                </button>
              </div>
            </div>

          </div>

        </div>
        {/* Mobile Navigation Drawer Component */}
        <MobileMenu
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          pathname={pathname}
          isAboutActive={isAboutActive}
          isProductsActive={isProductsActive}
        />
      </header>
    </>
  );
}