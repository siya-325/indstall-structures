"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface MotionWrapperProps {
  children: React.ReactNode;
  className?: string;
  type?: "editorial" | "image-text" | "grid-stagger" | "hero";
  direction?: "left" | "right" | "up";
}

export default function MotionWrapper({
  children,
  className = "",
  type = "editorial",
  direction = "up",
}: MotionWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Check prefers-reduced-motion
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion || !containerRef.current) return;

      const container = containerRef.current;
      const headings = container.querySelectorAll("h1, h2, h3, h4");
      const paragraphs = container.querySelectorAll("p");
      const buttons = container.querySelectorAll("a, button:not(.no-motion)");
      const images = container.querySelectorAll("img, .motion-image-target");
      const items = container.querySelectorAll(".motion-item-target");

      // Set initial hidden states safely
      const initialY = direction === "up" ? 16 : 12;
      const initialX = direction === "left" ? -16 : direction === "right" ? 16 : 0;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 85%", // Trigger early when ~15% enters viewport
          once: true, // Fire once per page visit / component mount
        },
        defaults: { ease: "power2.out", duration: 0.5 },
      });

      if (images.length > 0) {
        tl.fromTo(
          images,
          { opacity: 0, scale: 1.025, x: initialX },
          { opacity: 1, scale: 1, x: 0, duration: 0.55 },
          0
        );
      }

      if (headings.length > 0) {
        tl.fromTo(
          headings,
          { opacity: 0, y: initialY },
          { opacity: 1, y: 0, duration: 0.45 },
          0.06
        );
      }

      if (paragraphs.length > 0) {
        tl.fromTo(
          paragraphs,
          { opacity: 0, y: initialY * 0.75 },
          { opacity: 1, y: 0, duration: 0.45 },
          0.12
        );
      }

      if (items.length > 0) {
        tl.fromTo(
          items,
          { opacity: 0, y: initialY },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 },
          0.1
        );
      }

      if (buttons.length > 0) {
        tl.fromTo(
          buttons,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.4 },
          0.18
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
