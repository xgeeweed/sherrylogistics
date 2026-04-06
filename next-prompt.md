# SherryLogistics.com — Enhanced Stitch Prompt

A refined, editorial, typography-forward agency website for a Nantucket-based boutique digital consultancy. Sophisticated coastal minimalism with GSAP scroll-driven animations, abstract graphic elements, and generous whitespace. Light mode only. Award-worthy craft.

**DESIGN SYSTEM (REQUIRED):**
- Platform: Web, Desktop-first, fully responsive
- Theme: Light only — sophisticated coastal minimalism, editorial typography
- Background Primary: Warm White (#FAFAF7) for main page canvas
- Background Secondary: Pale Sand (#F5F0EB) for alternating sections
- Surface: Soft Oyster (#EDE8E3) for card backgrounds and hover states
- Primary Accent: Nantucket Slate (#4A5568) for headlines and primary text
- Secondary Accent: Driftwood (#8B7E74) for subheadings and decorative elements
- Tertiary Accent: Ocean Mist (#94A3B8) for subtle line art and graphic accents
- Highlight: Weathered Gold (#C4A882) for CTAs, active states, and emphasis
- Text Primary: Deep Charcoal (#2D3748) for body copy
- Text Secondary: Warm Gray (#718096) for captions and metadata
- Text Muted: Fog (#A0AEC0) for placeholders and disabled states
- Border: Sandy Edge (#E2DCD5) for dividers and card borders
- Typography Headline: Editorial serif (Playfair Display or similar) — large, tracked-out, uppercase options
- Typography Body: Clean geometric sans (Inter or DM Sans) — lightweight, high readability
- Typography Accent: Monospace or condensed sans for labels and tags
- Spacing Scale: 8px base — 8, 16, 24, 32, 48, 64, 96, 128, 192
- Border Radius: Minimal — 0px for editorial cards, 4px for buttons, 24px for pill tags
- Shadows: Ultra-subtle — `0 1px 3px rgba(0,0,0,0.04)` for cards
- Animations: GSAP ScrollTrigger — staggered text reveals, parallax layers, smooth section transitions
- Graphic Style: Abstract SVG line art — coastal geometry (wave patterns, shingle forms, lighthouse silhouettes as geometric abstractions)

**Page Structure:**

1. **Navigation Bar:** Fixed, transparent-to-solid on scroll. Logo left (typographic wordmark "SHERRY LOGISTICS"), minimal menu right (Services, Work, About, Contact). Hamburger on mobile. GSAP fade-in on load.

2. **Hero Section:** Full-viewport. Oversized animated headline — split-text GSAP reveal: "WE BUILD DIGITAL EXPERIENCES THAT ELEVATE BRANDS" with each word staggering in. Below: one-line subtext "Nantucket-based web design, digital marketing & AEO/SEO consulting." Subtle abstract coastal line art animation plays behind text — geometric wave forms drawn with SVG stroke-dashoffset. Scroll indicator arrow pulses at bottom.

3. **Services Section:** Three-column grid on desktop, stacked on mobile. Each service card has: oversized numeral (01, 02, 03), editorial headline, 2-line description, and subtle hover animation (card lifts, accent line extends). Services:
   - **01 — Web Design & Development** — "Bespoke websites built for performance, aesthetics, and conversion."
   - **02 — Digital Marketing** — "Strategic campaigns that connect brands with their audience."
   - **03 — AEO & SEO** — "Future-proof search optimization for AI and traditional engines."
   Each card reveals via GSAP ScrollTrigger stagger (slide up + fade in, 0.15s delay between).

4. **Portfolio Showcase:** Horizontal scroll gallery or large stacked cards. Each project: project name in large serif type, one-line description, subtle tag chips (Web Design, SEO, Branding). Projects: Clarke Brothers Construction, Nantucket Garden Club, Nantucket Looms Interiors, R. Bradley Builders, NantucketAI. Cards animate in with parallax offset — image/graphic layer moves slower than text layer. "View All Work →" link at end.

5. **About / Story Section:** Split layout — left side: large editorial text block with pull quote styling. Right side: abstract graphic element (geometric Nantucket island outline or lighthouse abstraction). Headline: "ROOTED IN NANTUCKET. REACHING EVERYWHERE." Body text: founding story, philosophy, approach. GSAP text line-by-line reveal on scroll.

6. **Differentiator Bar:** Horizontal strip with key stats or differentiators in large typography, scrolling/marquee-style with GSAP: "10+ Years Experience — 50+ Projects Delivered — Nantucket Born & Based — AI-Forward Approach"

7. **Testimonials Section:** Minimal carousel or stacked quotes. Large quotation mark graphic element. Client name and company in small caps below. Smooth GSAP crossfade between testimonials.

8. **Contact Section:** Clean split — left: large headline "LET'S BUILD SOMETHING TOGETHER" with contact details (email, phone, location: Nantucket, MA). Right: minimal contact form (Name, Email, Message, Submit button in Weathered Gold). Form fields have animated underline focus states.

9. **Footer:** Full-width, Pale Sand background. Logo wordmark, navigation links, social icons (minimal line-style), copyright. Small Nantucket coordinates easter egg: "41.2835° N, 70.0995° W"

**Animation Directives (GSAP):**
- Page load: Navigation fades in (0.6s), hero headline splits and staggers word-by-word (0.8s total)
- Scroll: Each section triggers independently via ScrollTrigger
- Text reveals: SplitText with y:40, opacity:0 → y:0, opacity:1, stagger 0.05s
- Cards: translateY(60px), opacity:0 → origin, stagger 0.15s
- Parallax: Background graphic layers at 0.3x scroll speed
- Hover: Buttons scale(1.02) with 0.3s ease, cards translateY(-4px) with shadow increase
- Page transitions: Smooth scroll-to with GSAP ScrollToPlugin
- Easing: power3.out for reveals, power2.inOut for hovers

**Graphic Elements (SVG, not photos):**
- Abstract wave line art — thin strokes in Ocean Mist (#94A3B8)
- Geometric lighthouse silhouette — minimal, angular
- Shingle-pattern tessellation for section backgrounds (ultra-subtle, 3% opacity)
- Dot grid pattern overlays for depth
- Curved connector lines between sections

**Responsive Breakpoints:**
- Desktop: 1280px+ (full layout)
- Tablet: 768-1279px (2-column grids collapse, horizontal scroll → vertical stack)
- Mobile: <768px (single column, reduced animation complexity, hamburger nav)
