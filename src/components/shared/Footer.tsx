import Link from "next/link";
import Logo from "@/components/shared/Logo";
import { ArrowUpRight, MapPin, Phone, Mail, Clock } from "lucide-react";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#414141] text-white pt-16 pb-12 border-t border-white/10">
      <div className="w-full px-6 sm:px-10 lg:px-12 xl:px-16">

        {/* Top Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">

          {/* Left Column: Brand & CTA */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <Logo className="h-12 sm:h-14 lg:h-16 w-auto mb-5" lightText={true} />
            </Link>

            <p className="text-white/90 text-base sm:text-lg leading-relaxed font-normal max-w-md">
              Indstaal Infrastructure is Ahmedabad&apos;s premier PEB manufacturer and heavy structural steel fabrication leader.
            </p>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center space-x-2 border border-white/50 hover:border-white text-white text-sm font-mono tracking-widest uppercase py-3.5 px-7 rounded-full transition-all duration-200 hover:bg-white/10 shadow-sm"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="w-4 h-4 text-white" />
              </Link>
            </div>
          </div>

          {/* Right Navigation Columns (Comprehensive & Sleek Minimal Typography) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-base sm:text-lg font-normal">

            {/* Column 1: Quick Links */}
            <div>
              <div className="text-sm font-bold uppercase tracking-wider text-white mb-4 font-mono">
                Quick Links
              </div>
              <ul className="space-y-3 text-white/85">
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    Our Company
                  </Link>
                </li>
                <li>
                  <Link href="/about/csr" className="hover:text-white transition-colors">
                    CSR Initiatives
                  </Link>
                </li>
                <li>
                  <Link href="/about/journey" className="hover:text-white transition-colors">
                    Our Journey
                  </Link>
                </li>
                <li>
                  <Link href="/our-infra" className="hover:text-white transition-colors">
                    Infrastructure
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-white transition-colors">
                    Projects Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/rdsovendor" className="hover:text-white transition-colors">
                    RDSO Vendor
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-white transition-colors">
                    News & Blog
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact Page
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Steel Solutions */}
            <div>
              <div className="text-sm font-bold uppercase tracking-wider text-white mb-4 font-mono">
                Steel Solutions
              </div>
              <ul className="space-y-3 text-white/85">
                <li>
                  <Link href="/products/peb" className="hover:text-white transition-colors">
                    PEB Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/products/steel-fabrication" className="hover:text-white transition-colors">
                    Steel Fabrication
                  </Link>
                </li>
                <li>
                  <Link href="/products/steel-girder" className="hover:text-white transition-colors">
                    Steel Girders
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact Info */}
            <div>
              <div className="text-sm font-bold uppercase tracking-wider text-white mb-4 font-mono">
                Contact Info
              </div>
              <ul className="space-y-3 text-white/85 text-base sm:text-lg">
                <li className="flex items-center space-x-2.5">
                  <Mail className="w-4 h-4 text-white/80 shrink-0" />
                  <a href="mailto:info@indstaal.com" className="hover:text-white transition-colors">
                    info@indstaal.com
                  </a>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Phone className="w-4 h-4 text-white/80 shrink-0" />
                  <a href="tel:+918181006644" className="hover:text-white transition-colors font-medium">
                    +91 81810 06644
                  </a>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Phone className="w-4 h-4 text-white/80 shrink-0" />
                  <a href="tel:+919408006644" className="hover:text-white transition-colors font-medium">
                    +91 94080 06644
                  </a>
                </li>
                <li className="flex items-start space-x-2.5 pt-1">
                  <MapPin className="w-4 h-4 text-white/80 shrink-0 mt-1" />
                  <span className="leading-snug">
                    401-402, Shilp Satved, B/s Sindhu Bhavan, Bodakdev, Ahmedabad 380054, Gujarat
                  </span>
                </li>
              </ul>
            </div>

          </div>

        </div>

        {/* Minimal Thin Divider Line */}
        <div className="border-t border-white/15 my-10" />

        {/* Sub-footer Bar (ArcelorMittal Style Monospace Typography) */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4 text-[11px] sm:text-xs font-mono tracking-widest text-white/70 uppercase">

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
            <span>&copy;{currentYear} INDSTAAL</span>
            <Link href="/contact" className="hover:text-white transition-colors">
              TERMS OF USE
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              PRIVACY POLICY
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              COOKIE NOTICE
            </Link>
          </div>

          <div className="text-center lg:text-right">
            DESIGNED AND BUILT BY{" "}
            <a
              href="https://gandhimediasolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/90 hover:text-white underline underline-offset-4 decoration-white/40 hover:decoration-white hover:font-bold transition-all"
            >
              GANDHI MEDIA SOLUTIONS
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}