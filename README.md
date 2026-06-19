# Voxility Case Studies

Standalone case study pages for [Voxility.ai](https://voxility.ai), built with the same design language as the main marketing site.

## Routes

| Route | Description |
|-------|-------------|
| `/npi` | Newtown Performance Institute — sports & athletic performance case study |
| `/case-studies/newtown-performance-institute` | Legacy route that permanently redirects to `/npi` |
| `/` | Redirects to the NPI case study |

## Development

```bash
npm install
npm run dev    # http://localhost:3000
npm run build
npm start
```

## Project structure

```
app/
  globals.css                          # Design tokens + utility classes
  layout.tsx                           # Root layout, fonts, theme
  npi/
    page.tsx                           # NPI case study route
    metadata.ts                        # Canonical + Open Graph metadata for /npi
  case-studies/newtown-performance-institute/
    page.tsx                           # Legacy route redirect -> /npi
components/
  site-header.tsx                      # Glass nav + footer
  section.tsx                          # Two-column content sections
  feature-list.tsx                     # Arrow-right feature breakdown
  pull-quote.tsx                       # Gradient-bordered testimonial
  stat-grid.tsx                        # Scope stat cards
  cta-section.tsx                      # Closing CTA block
  theme-provider.tsx / theme-toggle.tsx
  three/                               # Ambient Three.js visual layers
    hero-particle-field.tsx
    cta-ambient-wave.tsx
  ui/button.tsx
public/brand/voxility-color.svg
```

## Three.js ambient layers

- Dependency: `three` (installed in `package.json`)
- Rendering strategy: client-only with `next/dynamic(..., { ssr: false })`
- Scope: used only in the NPI case study hero and footer CTA sections
- Performance safeguards:
  - disables on low-end devices (`navigator.hardwareConcurrency < 4`)
  - disables when `prefers-reduced-motion: reduce` is set
  - caps animation to 60fps and disposes renderer/geometry on unmount

---

## Voxility.ai — Design Language Reference

> For Cursor: audit the existing codebase against these tokens before
> writing any new code. Do not introduce new design tokens — match these exactly.

### Stack
- **Framework:** Next.js 14 App Router
- **Styling:** Tailwind CSS v4 + CSS custom properties
- **Fonts:** Geist Sans (display + body), Geist Mono (code/data)
- **Theme:** Light default, Dark mode via `html.dark` class

### Color Tokens (HSL — from :root)

#### Dark Mode (`html.dark`)
```css
--background: 222 47% 3%        /* #050810 — near black */
--foreground: 210 40% 98%       /* #F7F9FC — off white */
--card: 222 40% 6%              /* #0A0F1A — dark surface */
--primary: 9 95% 58%            /* #F4420E — main CTA red */
--primary-glow: 22 100% 62%     /* #FF8A3D — warm orange glow */
--primary-deep: 358 78% 42%     /* #C01A1A — deep red */
```

#### Light Mode (default)
The site loads light by default — background is warm off-white
(`data-color-scheme: light` on html tag). Primary accent stays the
same red-orange across both modes.

### Layout
- **Max width:** `max-w-[1320px]` container, `mx-auto px-5 md:px-8`
- **Section padding:** `pt-28 md:pt-32` top, generous bottom spacing
- **Grid:** 12-col Tailwind grid, typically asymmetric splits (60/40)

### Component Patterns

**Navigation:** `glass-surface fixed inset-x-0 top-0 z-50 border-b border-border/40`

**Cards:** `bg-card`, `border-border`, `shadow-card`, `gradient-border` accent wrapper

**Buttons:** `bg-gradient-primary`, `rounded-md`, `conic-border` wrapper on primary CTAs

**Feature lists:** `ArrowRight` icon + `text-[13px] text-foreground/85` rows

**Pull quotes:** `gradient-border` + `shadow-glow-soft` for accent treatment

### What NOT to Do
- No new color tokens — use existing HSL variables only
- No pill/fully-rounded buttons
- No centered hero headlines
- No new font imports — Geist Sans + Geist Mono only
