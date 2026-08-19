# Performance & Architecture Rules: Minimal Client JS / Maximum Server Components (RSC)

1. **Maximal React Server Components (RSC)**:
   - All pages (`app/**/page.tsx`), section layouts, footers (`components/Footer.tsx`), logos (`components/Logo.tsx`), and static content MUST remain 100% Server Components (NO `"use client"`).
   - Only add `"use client"` to isolated leaf components that strictly require browser state or DOM event handlers (`useState`, `useEffect`, `onClick`, `onScroll`).

2. **Zero JS Animation Libraries**:
   - Do NOT install or use heavy JavaScript animation frameworks (e.g. Framer Motion, GSAP, Lottie).
   - Use CSS transitions, Tailwind utilities, and native CSS `@keyframes` in `globals.css` (e.g., `.animate-dropdown`, `backdrop-blur`) to achieve 60fps animations with 0 JavaScript bundle overhead.

3. **Lean Client Boundaries**:
   - Keep client state isolated to leaf nodes.
   - Do not pass non-serializable props or unnecessary large objects down client boundaries.

4. **Static HTML Pre-rendering (SSG)**:
   - Ensure all static routes build as 100% static HTML (`○ Static / ● SSG`) during `next build` with zero runtime SSR overhead.

# INDSTAAL Motion & Animation Design System Rules

1. **Precise Motion. Industrial Scale. Zero Waiting**:
   - Motion must feel premium, responsive, industrial, and precise. Never slow, lazy, delayed, or distracting.
   - Animations must NEVER block user interaction or feel like page loading.

2. **3 Motion Levels & Timing**:
   - **Level 1 — Micro Motion (150–250ms)**: Buttons, hover, arrow shifts, active underlines. Immediate feedback.
   - **Level 2 — Editorial Motion (400–600ms)**: Section entrances, typography reveals, stats, image reveals.
   - **Level 3 — Cinematic Motion (700–900ms)**: Homepage hero, major showcases, key visual transitions.

3. **Staggers & Triggers**:
   - Restrained stagger delays (50–100ms intervals). Never force users to watch long sequential page assembly.
   - Trigger animations when content enters the visual attention zone.

4. **Hierarchy & Composition**:
   - Maintain 60-70% static content, 20-30% subtle motion, 5-10% strong cinematic motion.
   - Text entrance: subtle opacity `0 -> 1` and `translateY(12-24px -> 0)`. No bounce, elastic, or wild flying text.
   - Image entrance: subtle container clip/opacity reveal with `scale(1.04 -> 1.0)`.

5. **Accessibility**:
   - Always respect `prefers-reduced-motion: reduce`. Provide instant visibility without motion when reduced motion is preferred.

# INDSTAAL Global Visual & Colour Design Principles

1. **Primary Canvas is WHITE / WARM-WHITE**:
   - White is the primary canvas for the majority of the website. Do NOT alternate dark/light like a chessboard.
   - Light grey (`#F7F7F5`) is used selectively as a secondary background for visual rhythm.
   - Dark grey (`#292C2D`) is reserved exclusively for special CINEMATIC MOMENTS (e.g. Hero, key showcases, final CTA).

2. **GOLD (`#C99F32`) is an EXTREMELY RESTRAINED Signal**:
   - Gold is a signal, NOT a canvas.
   - Never use gold headings, gold text everywhere, gold borders everywhere, gold backgrounds, or gold gradients.
   - Use gold ONLY for active indicators, small structural markers, or primary CTA signals.

3. **Text Hierarchy (ArcelorMittal Editorial Style)**:
   - Primary Headings: `#292C2D` (Deep Graphite) / Near-black with `font-light` or `font-normal`.
   - Body Paragraphs: `#414141` (Rich Slate) with `font-light` — subtle, high-end editorial distinction.
   - Avoid pure `#000000` text defaults and loud color combinations.

4. **Imagery & Video are the Primary Colour Source**:
   - Let high-resolution industrial photography and video provide real-world color richness (steel, machinery, warm lights, concrete tones) rather than artificial UI colors.

5. **Headings as Brand Statements**:
   - Avoid generic eyebrow labels (`ABOUT US`, `OUR SERVICES`). Headings should advance the brand narrative (e.g. `BUILT TO MOVE INDUSTRY FORWARD.`).

6. **Standard Expanded Container Size (`max-w-8xl` / 96rem / 1536px)**:
   - All website section containers use `max-w-8xl` (`96rem` / `1536px`) by default to maintain expanded full-width architecture and reduce excess left/right side margins.

7. **Standard Content Block Spacing (`space-y-3 desktop:space-y-4`)**:
   - Spacing between headings, body paragraph containers, and CTAs strictly uses `space-y-3 desktop:space-y-4` across all section text blocks.


