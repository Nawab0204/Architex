# ARCHITEX Design System

Single source of truth for the visual, typographic, layout, imagery, motion, and accessibility standards of **ARCHITEX** (`raarchitex.com`). Every page may use a distinctive editorial layout while sharing these tokens, components, and rules.

## 1. Brand & Editorial Rules

- **Practice name:** Always `ARCHITEX` with the existing `RA` monogram (`/Tab-logo-cropped.png`) preceding the wordmark.
- **Language:** British English throughout (`visualisation`, `organise`, `programme`, `centre`, `colour`, `licence`).
- **Tone:** Calm, architectural, direct, concrete. No exclamation marks, emojis, exaggerated marketing claims, or filler copy.
- **Content boundaries:**
  - Do not promote new-build services.
  - Do not guarantee planning permission, approval, compliance, or timescales.
  - Do not claim unverified credentials, awards, team members, fees, or extensive structural engineering/steelwork calculations.
  - Mention **3D visualisation** as a service **only** on `/services/architecture-and-design`.
  - Banned clichés: `elevate`, `seamless`, `unlock`, `cutting-edge`, `revolutionize`, `empower`, `in today's fast-paced world`, `take it to the next level`, `100%`, `endless`, `millimetres accurate`.
- **Attribution & honesty:**
  - Keep open-source reference studies (*WikiHouse Skylark*, *Villa Verde*) visually separate from ARCHITEX’s own archive, with clear attribution and illustrative-image disclaimers.
  - Never present stock photography, generated imagery, external projects, or concept studies as completed ARCHITEX commissions.
  - Preserve the honest `mailto:` enquiry draft workflow on `/contact` (no fake server submission claims).
- **Navigation & footer:**
  - Primary navigation order: `Services` (dropdown: `Architecture & Design`, `Planning & Permissions`, `Technical Design`) → `Projects` → `Studio` → `Contact`.
  - No `Home` text link in the nav (the RA + ARCHITEX lock-up links home). No `Book consultation` button in the top header.
  - FAQ linked only in the footer. Preserve `Made by Botlytices` (`https://botlytices.com/`).

## 2. Colour Palette

No pure `#000000` or harsh saturated gradients. All foreground/background pairings meet WCAG AA contrast.

| Token | Hex | Role |
| --- | --- | --- |
| `--color-ivory` | `#f4f1ea` | Primary canvas / warm paper background |
| `--color-stone` | `#ebe6da` | Secondary editorial band (subtle tonal shift) |
| `--color-stone-deep` | `#e8e4da` | Photographic placeholder / hover matte |
| `--color-white` | `#ffffff` | Crisp surface for contrast bands and drawing mattes |
| `--color-rule` | `#dcd8cc` | Primary hairline border & horizontal divider |
| `--color-rule-strong` | `#c8c2b4` | Underline hover / emphasised divider |
| `--color-charcoal` | `#141413` | Deep dark section ground & lightbox backdrop |
| `--color-ink` | `#1a1a1a` | Primary body & heading ink |
| `--color-muted` | `#5c5850` | Secondary readable body text |
| `--color-subtle` | `#736e65` | Captions, metadata, quiet labels |
| `--color-accent` | `#D01020` | Restrained ARCHITEX brand red (primary CTAs, active markers, focus ring) |
| `--color-accent-hover` | `#b00d1b` | Brand red hover state |
| `--color-whatsapp` | `#1b7a46` | WhatsApp quick-action button only |

## 3. Typography

Loaded via Google Fonts in `index.html`:

- **Display / Headings (`--font-serif-heading`):** `Cormorant Garamond` (400, 500, 600, italic 400).
- **Body / UI (`--font-sans-body`):** `Plus Jakarta Sans` (300, 400, 500, 600, 700).
- **Technical metadata (`--font-mono-tech`):** `Space Mono` (400, 700) — used sparingly for drawing numbers, scales, zoom percentages, and tabular dates.

| Role | Size | Tracking | Line Height | Weight |
| --- | --- | --- | --- | --- |
| Hero display (`h1`) | `clamp(2.75rem, 6vw, 5.25rem)` | `-0.025em` | `1.03–1.06` | `400` |
| Section heading (`h2`) | `clamp(2rem, 3.5vw, 3rem)` | `-0.02em` | `1.08–1.12` | `400` |
| Sub-heading (`h3`) | `1.5rem–1.75rem` | `-0.015em` | `1.2` | `400` |
| Editorial lead | `1.125rem–1.25rem` | `0` | `1.6` | `300` |
| Body copy | `0.9375rem–1rem` | `0` | `1.65–1.7` | `300–400` |
| Eyebrow / label | `0.75rem` (`12px`) | `0.12em` | `1.2` | `500` (uppercase) |
| Metadata / caption | `0.75rem–0.8125rem` | `0.01em` | `1.5` | `300–400` |

- Maximum comfortable prose measure: `65ch` (`max-w-[65ch]`).

## 4. Layout, Spacing & Grid

- **Base unit:** `8px` scale (`gap-4 / 6 / 8 / 12`, `py-16 / 20 / 28 / 32`).
- **Max container width:** `1440px` (`max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12`).
- **Grid:** 12-column responsive layout (`grid-cols-1 lg:grid-cols-12`) supporting varied compositions per page (split screens, asymmetrical spreads, sticky text rails, full-bleed bands, and alternating editorial rows).
- **Breakpoints:** Mobile-first; verified mentally and structurally for `320px`, `375px`, `768px`, `1024px`, and `1440px`. Zero horizontal overflow (`overflow-x: clip` on `html, body`).
- **Section rhythm:** Generous desktop vertical padding (`80px–128px`), balanced mobile padding (`56px–80px`).
- **Floating control clearance:** Bottom-right floating controls (`FloatingActions`) sit at `bottom-4 right-4 sm:bottom-6 sm:right-6`. Footers reserve `pb-36 sm:pb-32`, and `/contact` hides the redundant floating consultation pill so form fields and submit actions stay unobstructed.

## 5. Radius, Borders & Elevation

- **Radius:** Sharp architectural `0px` on photography frames, drawing mattes, buttons, inputs, dropdown menus, and disclosure rows. Circular (`rounded-full`) is reserved exclusively for the WhatsApp icon button, play button, and minimal hero slide indicators.
- **Borders:** Hairline `1px` rules (`#dcd8cc` on ivory, `#d4cebf` on stone, `white/15` on charcoal).
- **Shadows:** Flat by default. Soft layered elevation only on floating overlays (`dropdown`, `lightbox`, `play` control, `FloatingActions`).

## 6. Imagery & Drawing Treatment

- **Photography (`object-cover`):** Framed inside `--color-stone-deep` (`#e8e4da`) containers with `1px` hairline border and `EditorialImage` fallback handling. Lazy-load below-the-fold media; load only the primary above-the-fold hero image with `loading="eager"` and `fetchPriority="high"`.
- **Technical drawings (`object-contain`):** Always displayed upright inside crisp white mattes (`bg-white border border-[#dcd8cc] p-4 sm:p-8`) so dimensions, annotations, and title blocks are never clipped.
- **Focal cropping:** Meaningful `alt` text on every informative image; empty `alt=""` with `aria-hidden="true"` strictly on decorative textures.
- **Zero-disappearance guarantee:** Images remain fully visible (`opacity: 1`) even if animations or scripts fail; scroll/entrance effects must never trap content at `opacity: 0`.

## 7. Motion & Interaction

- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (calm, weighted, architectural — never bouncy).
- **Durations:** `200ms–300ms` for colour/border/focus states; `600ms–900ms` for subtle image scale (`scale-[1.03]`) and slide fades.
- **Animated properties:** Only `transform` and `opacity`.
- **Reduced motion:** Global `@media (prefers-reduced-motion: reduce)` neutralises transitions, animations, and smooth scrolling.
- **Keyboard & gallery accessibility:** Visible `2px` `#D01020` focus rings (`:focus-visible`), `Escape` to close overlays, `ArrowLeft`/`ArrowRight` to navigate plates, `+`/`-`/`0` zoom/reset shortcuts, proper focus placement on dialog open and focus restoration on close.

## 8. Shared Primitives & Architecture

- **Design tokens & utility classes:** `src/index.css`
- **Reusable layout & control primitives:** `src/components/ui/EditorialPrimitives.tsx` (`SectionShell`, `SectionHeader`, `EditorialButton`, `EditorialLink`, `MediaFrame`)
- **Core shared media & interactive components:**
  - `src/components/EditorialImage.tsx` (safe fallback & prop-sync)
  - `src/components/ProjectCard.tsx` (clean monograph preview, photo vs drawing framing)
  - `src/components/StudioFilm.tsx` (click-to-play lazy-loaded video frame)
  - `src/components/Lightbox.tsx` (keyboard/touch/zoom full-screen image viewer)
  - `src/components/ProjectDrawingsViewer.tsx` (tabbed drawing sheet inspector with fullscreen pan/zoom & PDF download)
  - `src/components/ContactForm.tsx` (accessible validation, error summary, honest `mailto:` draft handoff)
- **Cloudflare Workers deployment:** Static Vite SPA build (`npm run build` → `dist/`). No server runtime changes required.
