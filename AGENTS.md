# Mazhwetu General Works — Agent Rules

This project follows the Premium Website Engineering Manual supplied with the project.

## Non-negotiable build order

Strategy -> sitemap/IA -> content hierarchy -> visual system -> component system -> page composition -> conversion -> interaction -> responsive -> accessibility -> ownership -> launch foundations -> QA.

## One primary job

Primary website job: turn relevant visitors into qualified project enquiries while making Mazhwetu's work and capabilities immediately understandable.

Primary CTA: Start a project -> `#contact`.
Secondary route: View the work -> `/projects`.

## Content integrity

Do not invent clients, testimonials, reviews, awards, certifications, project outcomes, project counts, years of experience beyond supplied facts, guarantees or numerical performance claims.

Project imagery in `content/images.ts` is temporary reference photography and must be replaced with real Mazhwetu project photography before launch.

## Component discipline

Sections live in `components/sections/` and animation behaviors live in `components/motion/`.

Prefer reusable structural components with data-driven content. Do not create repeated card-grid wallpaper simply because the component is convenient.

## Motion

Use GSAP/ScrollTrigger (and SplitText for headings) for purposeful reveal and media motion.
Lenis runs site-wide from `components/motion/SmoothScroll.tsx`. Locomotive Scroll has been removed; never add a second scroll engine.
Animate with opacity, not `visibility`/`autoAlpha`, so content stays keyboard-focusable before it is revealed.
Page curtain and pointer extras live in `components/motion/`; keep them short, skip them under reduced motion, and never let decoration block content or clicks.

No scroll hijacking, long blocking transitions, essential hover-only interactions, or decorative animation with no user/system purpose.

Always respect `prefers-reduced-motion`.

## Visual system

Use the provided palette:
- Deep Forest `#07100A`
- Near Black `#111711`
- Warm Off-White `#F3F1EA`
- Soft White `#F5F3EC`
- MGW Green `#8FC56C`
- Green Highlight `#A4D383`
- Muted Green `#4B8F4A`

Accent green is for action/emphasis, not blanket decoration.

## QA gate

Before release, test representative desktop/tablet/mobile widths, keyboard focus, semantic headings, contrast, touch targets, links, CTA destinations, image loading, overflow, reduced motion, metadata, indexability and contact routes.
