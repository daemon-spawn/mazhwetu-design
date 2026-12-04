# Mazhwetu General Works website

Next.js 16 (App Router) · TypeScript · GSAP 3.15 (ScrollTrigger, SplitText) · Lenis · hls.js

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint     # type-check
```

## Structure

| Path | What it is |
| --- | --- |
| `content/site.ts` | All owner copy, business facts, services, process, values, contact details |
| `content/projects.ts` | Case studies, gallery items and the home page "featured" list |
| `content/images.ts` | Image library (temporary Unsplash photos + local concept renders) |
| `app/` | Pages: home, `/about`, `/projects`, `/projects/[slug]`, 404, sitemap, robots |
| `components/sections/` | Home page sections |
| `components/projects/` | Gallery, lightbox, before/after slider, case gallery |
| `components/motion/` | Lenis smooth scroll + reveal components |
| `lib/gsap.ts` | GSAP plugin registration and shared motion constants |

## Before launch: replace temporary content

1. **Hero video**: `site.heroVideo` in `content/site.ts` points at a temporary HLS stream. Replace with Mazhwetu footage (HLS `.m3u8` or MP4). Update `site.heroPoster` to a real still.
2. **Photography**: every entry in `photos` (`content/images.ts`) is an Unsplash placeholder. Replace with real project photos. Concept renders in `public/images/renders` may stay as "concept" images.
3. **Case studies**: the three entries in `content/projects.ts` are samples (`sample: true`). Sample pages show a "Sample case study" tag, are `noindex`, and are left out of the sitemap. Replace with real projects (name, year, location, story, photos, before/after pairs), then set `sample: false`.
4. **Testimonials**: add verified quotes to `testimonials` in `content/site.ts`. The placeholder shows until then.
5. **Rating source**: set `site.rating.sourceUrl` (e.g. Google reviews) so the 4.5 rating links to its source.
6. **Credentials**: only the CIPC company registration (2015/074342/07) is confirmed. Add NHBRC or CIDB details **only if** the client provides them.
7. **Enquiry form**: no mail service is connected. The form currently opens the visitor's email app with the details filled in (`components/sections/EnquiryForm.tsx`). Swap `handleSubmit` for a POST to an API route (Resend, Formspree, etc.).
8. Set `NEXT_PUBLIC_SITE_URL` in production.

## Motion rules

Motion pieces (all in `components/motion/` unless noted):
- `PageTransition`: forest curtain between pages; same-page anchor links are left to Lenis.
- `Pointer`: "View"/"Open" cursor label over `[data-cursor]` elements and a magnetic pull on `.btn`; mouse users only.
- `Reveal` / `SplitReveal`: scroll reveals and masked line reveals (headings).
- `layout/Wordmark`: footer wordmark rises letter by letter.

- Lenis runs site-wide (Locomotive Scroll was removed so only one scroll engine runs).
- Every animation is wrapped in `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`; with reduced motion, content shows immediately, Lenis is off and the hero video doesn't autoplay.
- Reveals use opacity, never `visibility`, so content stays keyboard-focusable before it animates in.
- The hero video has a pause control.

## Dependency versions

Versions are pinned exactly. Lenis is pinned to 1.3.26 rather than the newest 1.3.27, which was under two weeks old at the time of the build.
