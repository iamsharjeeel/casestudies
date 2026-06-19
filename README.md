## Voxility.ai — Design Language Reference

> For Cursor: audit the existing codebase against these tokens before 
> writing any new code. Do not introduce new design tokens — match these exactly.

---

### Stack
- **Framework:** Next.js 14 App Router
- **Styling:** Tailwind CSS v4 + CSS custom properties
- **Fonts:** Geist Sans (display + body), Geist Mono (code/data)
- **Theme:** Light default, Dark mode via `html.dark` class

---

### Color Tokens (HSL — from :root)

#### Dark Mode (`html.dark`)
```css
--background: 222 47% 3%        /* #050810 — near black */
--foreground: 210 40% 98%       /* #F7F9FC — off white */
--card: 222 40% 6%              /* #0A0F1A — dark surface */
--card-foreground: 210 40% 98%
--muted: 222 40% 8%             /* slightly lighter surface */
--muted-foreground: 215 20% 70% /* subdued text */
--secondary: 222 40% 10%
--border: 222 40% 14%           /* subtle borders */
--input: 222 40% 10%

/* Brand — Red/Orange */
--primary: 9 95% 58%            /* #F4420E — main CTA red */
--primary-glow: 22 100% 62%     /* #FF8A3D — warm orange glow */
--primary-deep: 358 78% 42%     /* #C01A1A — deep red */
--accent: 22 100% 62%           /* same as primary-glow */
--ring: 9 95% 58%
```

#### Light Mode (default)
The site loads light by default — background is warm off-white 
(`data-color-scheme: light` on html tag). Primary accent stays the 
same red-orange across both modes.

---

### Gradients
```css
--gradient-primary: linear-gradient(135deg, 
  hsl(var(--primary-deep)) 0%, 
  hsl(var(--primary)) 55%, 
  hsl(var(--primary-glow)) 100%)

--gradient-hero: 
  radial-gradient(60% 60% at 18% 12%, hsl(var(--primary) / .35) 0%, transparent 60%),
  radial-gradient(50% 50% at 88% 90%, hsl(var(--primary-glow) / .25) 0%, transparent 60%),
  linear-gradient(180deg, hsl(var(--background)) 0%, #030407 100%)

--gradient-subtle: radial-gradient(80% 60% at 50% 0%, 
  hsl(var(--primary) / .18) 0%, transparent 70%)
```

---

### Shadows
```css
--shadow-glow: 0 0 80px hsl(var(--primary) / .5)
--shadow-glow-soft: 0 0 120px hsl(var(--primary-glow) / .25)
--shadow-primary: 0 10px 40px -10px hsl(var(--primary) / .45)
--shadow-card: 0 4px 30px -4px rgba(0,0,0,.55)
```

---

### Border Radius & Transitions
```css
--radius: .875rem               /* 14px — main component radius */
--transition-smooth: .3s cubic-bezier(.4, 0, .2, 1)
--transition-fast: .15s cubic-bezier(.4, 0, .2, 1)
```

---

### Typography
| Role | Font | Weight | Size |
|------|------|--------|------|
| Display hero | Geist Sans | 800 | `text-5xl` / `text-6xl` (3–3.75rem) |
| Section heading | Geist Sans | 700 | `text-3xl` / `text-4xl` |
| Subheading | Geist Sans | 500 | `text-xl` / `text-2xl` |
| Body | Geist Sans | 400 | `text-base` / `text-lg` |
| Eyebrow label | Geist Sans | 600 | `text-xs`, uppercase, `tracking-wide` |
| Data / code | Geist Mono | 400 | `text-sm` |

**Eyebrow pattern:** All caps, `tracking-wide` (0.025em), 
prefixed with a dot `•` or dash `—`. 
Example: `• REVENUE ARCHITECTURE FOR APPOINTMENT-DRIVEN SERVICE BUSINESSES`

---

### Layout
- **Max width:** `max-w-[1320px]` container, `mx-auto px-5 md:px-8`
- **Section padding:** `pt-28 md:pt-32` top, generous bottom spacing
- **Grid:** 12-col Tailwind grid, typically asymmetric splits (60/40)
- **Border radius on cards:** `--radius` (0.875rem)

---

### Component Patterns

**Buttons**
- Primary: solid `hsl(var(--primary))` bg, white text, `rounded-[var(--radius)]`, 
  `px-6 py-3`, `font-semibold`, hover darkens with `--transition-fast`
- Secondary: transparent bg, border `hsl(var(--border))`, same sizing
- No pill shapes. No fully rounded buttons.

**Cards**
- Background: `hsl(var(--card))`
- Border: `1px solid hsl(var(--border))`
- Shadow: `--shadow-card`
- Radius: `--radius`
- Glass variant: `background: hsl(var(--background) / .7)` with `backdrop-blur`

**Navigation**
- Class: `glass-surface fixed inset-x-0 top-0 z-50 border-b border-border/40`
- Glassmorphism effect — blurred background, subtle bottom border

**Ambient orbs (hero background)**
- Blurred radial gradient circles, `pointer-events-none`, `aria-hidden`
- Animated with `orb-float` keyframe (slow float, 16s ease-in-out infinite)
- Use sparingly — only in hero sections

---

### Motion
- Page sections: fade-up on scroll entry
- Orbs: `animate-orb-float` — slow, ambient, subtle
- Hover states: `--transition-fast` (0.15s)
- Smooth transitions: `--transition-smooth` (0.3s)
- Respect `prefers-reduced-motion`

---

### Tone & Copy Patterns
- Headlines: declarative, end-focused, punchy. Left-aligned always.
- Eyebrows: category-setting, descriptive, all caps
- Body: direct, written for operators, no fluff
- CTAs: specific action verbs. "Book a 30-min strategy call" not "Get started"
- No emoji in UI copy

---

### What NOT to Do
- No new color tokens — use existing HSL variables only
- No pill/fully-rounded buttons
- No centered hero headlines
- No heavy drop shadows beyond what's defined above
- No new font imports — Geist Sans + Geist Mono only
- No scattered animations — orchestrated and purposeful only
- Do not override `--radius`, `--transition-smooth`, or `--transition-fast`
