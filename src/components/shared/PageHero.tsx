import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import MotionWrapper from "@/components/motion/MotionWrapper";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageHeroProps {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
  category?: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt?: string;
  heightClassName?: string;
  titleClassName?: string;
}

export default function PageHero({
  title,
  breadcrumbs,
  category,
  subtitle,
  imageSrc,
  imageAlt = "INDSTAAL Industrial Infrastructure",
  heightClassName = "h-[40vh] sm:h-[78vh] laptop:h-[70vh] min-h-[400px]",
  titleClassName = "text-5xl sm:text-7xl desktop:text-8xl font-light text-white tracking-tight font-sans leading-[1.05]",
}: PageHeroProps) {
  return (
    <section className={`relative w-full ${heightClassName} overflow-hidden bg-[#292C2D] text-white flex items-end justify-center px-6 sm:px-8 laptop:px-12`}>
      {/* Background Photography */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover object-center brightness-90"
        sizes="100vw"
      />

      {/* Plain Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 pointer-events-none" />

      {/* Bottom Content Area */}
      <MotionWrapper className="max-w-8xl w-full pb-12 relative z-10 space-y-3 sm:space-y-4">
        {/* Category / Breadcrumb Row */}
        {(() => {
          const filteredCrumbs = breadcrumbs?.filter(
            (c) => c.label.toUpperCase() !== "HOME"
          );

          if (filteredCrumbs && filteredCrumbs.length > 0) {
            return (
              <nav aria-label="Breadcrumb" className="flex items-center space-x-2 font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-white/75 font-thin">
                {filteredCrumbs.map((crumb, idx) => {
                  const isLast = idx === filteredCrumbs.length - 1;
                  return (
                    <div key={crumb.label + idx} className="flex items-center space-x-2">
                      {crumb.href && !isLast ? (
                        <Link href={crumb.href} className="hover:text-white transition-colors">
                          {crumb.label}
                        </Link>
                      ) : (
                        <span>{crumb.label}</span>
                      )}
                      <span className="text-white/40">/</span>
                    </div>
                  );
                })}
              </nav>
            );
          }

          if (category) {
            return (
              <div className="font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-white/75 font-medium flex items-center space-x-2">
                <span>{category}</span>
                <span className="text-white/40">/</span>
              </div>
            );
          }

          return null;
        })()}

        {/* Hero Title */}
        <h1 className={titleClassName}>
          {title}
        </h1>

        {/* Optional Subtitle */}
        {subtitle && (
          <p className="text-base sm:text-xl font-light text-[#F7F7F5]/80 max-w-2xl pt-2 sm:pt-4 leading-relaxed font-sans">
            {subtitle}
          </p>
        )}
      </MotionWrapper>
    </section>
  );
}
