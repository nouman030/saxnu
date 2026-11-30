# SAXNU — Master Design System & Motion Blueprint

## 1. Visual DNA (85 / 10 / 5 Rule)
- **85% Deep Obsidian:** `#050507` (canvas), `#0A0A0E` (cards/surfaces), `#000000` (pure voids).
- **10% Crisp Contrast & Hairlines:** `#F5F5F7` (primary text), `#8A8A93` (muted text), `rgba(255,255,255,0.08)` (1px borders).
- **5% Crimson Rim Accent:** `#FF1E27` — strictly for soft radial atmospheric glows, active step indicators, thin top-edge highlights, and primary CTA spotlight. Never use thick red borders on every card or gaming-laptop clichés.
- **No Sudden Light Mode:** The entire site (including comparison matrix and product configurator) stays strictly obsidian dark.

## 2. Typography
- **Display / Wordmark:** `Syncopate` (700, uppercase, wide tracking)
- **Headings / Editorial:** `Space Grotesk` (500–700, tight tracking)
- **Specs / Telemetry / Pricing:** `JetBrains Mono` (400–600)

## 3. Global Architectural Grid
- Fixed full-viewport overlay (`pointer-events-none z-10`) with 4 vertical 1px dashed hairline columns (`rgba(255,255,255,0.06)`) spanning the entire document height.
- Technical index labels (`01 / PRECISION`, `02 / ARCHITECTURE`, etc.) and minimal `+` corner crosshairs align to these grid lines.

## 4. Assets Map (`/public/images/`)
- `/images/hero-backdrop.webp` — Giant metallic SAXNU backdrop (Hero z-0)
- `/images/hero-laptop.png` — Transparent 3/4 floating flagship laptop (Hero z-20)
- `/images/side-profile.webp` — Ultra-thin ajar side profile (`mix-blend-lighten`)
- `/images/chip-matrix.webp` — 16-Core Matrix Engine macro render
- `/images/keyboard-deck.webp` — Top-down anodized unibody keyboard (`mix-blend-lighten`)
- `/images/lineup-stage.webp` — 3-zone crimson laser stage backdrop
- `/images/front-studio.webp` — Symmetrical front studio shot (`mix-blend-lighten`)

## 5. Motion Rules (60fps, Zero Three.js)
- Use `lenis` synced to `gsap.ticker` + `ScrollTrigger.update`, with `gsap.ticker.lagSmoothing(0)`.
- Always wrap animations in `gsap.context()` inside `useEffect` and call `ctx.revert()` on unmount.
- Use `gsap.matchMedia()` so pinned scroll timelines run on desktop (`min-width: 1024px`) and stack cleanly on mobile without touch scroll-jacking.
- Animate GPU-only properties (`x`, `y`, `scale`, `rotate`, `opacity`).

## 6. Product Lineup Data (INR)
1. **SAXNU Air 13** (`slug: air-13`) — ₹99,900 | 1.18 kg | 22H Battery | 12-Core Matrix | 13.6" OLED
2. **SAXNU Pro 14** (`slug: pro-14`, Flagship) — ₹1,49,900 | 1.45 kg | 20H Battery | 16-Core Matrix | 14.2" 120Hz OLED
3. **SAXNU Studio 16** (`slug: studio-16`) — ₹2,19,900 | 1.88 kg | 18H Battery | 24-Core Matrix Max | 16.2" 120Hz Mini-LED