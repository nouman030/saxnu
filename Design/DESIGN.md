# SAXNU — Design System, Motion & Conversion Architecture (`DESIGN.md`)

> **Instructions for AI Coding Agents:** Read this entire specification before writing any HTML, CSS, or JavaScript. Every layout decision, color token, animation, and asset placement MUST strictly adhere to this document. Do not fall back to generic SaaS templates, white backgrounds, or heavy 3D WebGL libraries.

---

## 1. Project Identity & Core Goal

* **Brand Name:** SAXNU
* **Category:** Futuristic Flagship Laptop Hardware (E-Commerce Landing Page; architecture must cleanly link out to future `/models/air-13`, `/models/pro-14`, `/models/studio-16` configurator pages).
* **Core Positioning:** Precision-engineered obsidian hardware — quiet under heavy load, zero thermal compromise, built from a single piece of anodized metal.
* **Primary Conversion Goal:** Pull visitors through a fast, cinematic hardware story so they stop scrolling, feel the engineering precision, pick their machine (`Air 13`, `Pro 14`, or `Studio 16`), and click through to the model/configure page.
* **Target Aesthetic:** Editorial Industrial Luxury meets Kinetic Hardware Storytelling (inspired by *Kernel One* telemetry precision + *RAZE* continuous vertical hairline grid & cross-section flow).

---

## 2. Visual DNA & Design Tokens

### 2.1 Color System (The 85 / 10 / 5 Rule)
To avoid looking like a dated "cheap gaming laptop" site, **85–90% of the canvas must remain deep obsidian, charcoal, and crisp white**. Crimson red is strictly reserved for atmospheric rim-light glows, subtle laser accents, and high-priority conversion cues.

```css
:root {
  /* Backgrounds & Surfaces */
  --bg-void: #000000;            /* Pure black for seamless blend-mode assets */
  --bg-obsidian: #050507;        /* Primary page canvas */
  --bg-surface: #0B0B0F;         /* Elevated bento cards & glass base */
  --bg-surface-hover: #121218;

  /* Typography */
  --text-primary: #F5F5F7;       /* Crisp off-white headlines */
  --text-secondary: #8A8A93;     /* Technical body copy */
  --text-muted: #52525B;         /* Micro metadata & coordinates */

  /* Accents (Use Sparingly) */
  --accent-crimson: #FF1E27;     /* Primary CTA, active highlight, laser glow */
  --accent-amber: #FF6B2B;       /* Secondary warm rim-light leak */
  --accent-glow: rgba(255, 30, 39, 0.22);

  /* Structural Hairlines & Glass */
  --grid-line: rgba(255, 255, 255, 0.08);
  --border-subtle: rgba(255, 255, 255, 0.12);
  --border-active: rgba(255, 30, 39, 0.55);
  --glass-bg: rgba(11, 11, 15, 0.65);
  --glass-blur: blur(16px);
}
```

### 2.2 Typography System
Create extreme visual tension by pairing aggressive wide/editorial display headings with razor-sharp monospace telemetry labels.

| Role | Font Family | Weight | Usage & Styling |
| :--- | :--- | :--- | :--- |
| **Brand Wordmark / Hero Display** | `Syncopate` or `Syne` | 700 / 800 | Navbar wordmark, massive section statements, uppercase, tight tracking (`-0.03em`). |
| **Section Headlines** | `Space Grotesk` | 500 / 700 | High-impact scannable headers (`clamp(2.5rem, 6vw, 5.5rem)`), line-height `0.95–1.05`. |
| **Body Copy** | `Inter` | 400 / 500 | Concise, zero-fluff product descriptions (`15px–17px`), max-width `52ch`. |
| **Telemetry / Specs / Tags** | `JetBrains Mono` | 400 / 500 | Section indices (`01 / PRECISION`), coordinates (`[00.04, 02.98]`), big numbers (`22H`, `16-CORE`, `120HZ`), uppercase (`letter-spacing: 0.12em`). |

### 2.3 Brand Mark Rule
* **DO NOT** use busy circuit-board or textured logos in the UI.
* **Navbar:** Clean, ultra-minimal geometric `SAXNU` text wordmark (`Syncopate`, wide letter-spacing).
* **Hero Stage:** Use the dedicated backlit metallic `SAXNU` poster asset (`hero-wordmark-bg.webp`) layered *behind* the floating laptop.

---

## 3. Master Asset Pack & Blending Rules

Place all 7 generated master renders in `/public/assets/` converted to optimized `.webp` (plus transparent `.png`/`.webp` cutout for the Hero laptop so it overlaps text cleanly).

| Asset Filename | Shot Reference | Section / Role | CSS / Layering Rule |
| :--- | :--- | :--- | :--- |
| `hero-laptop.webp` | Shot 1 (3/4 Floating) | Hero → Specs Continuous Anchor | **Cutout transparent PNG/WebP** (`z-index: 20`) floating *in front* of `hero-wordmark-bg.webp`. |
| `hero-wordmark-bg.webp` | Shot 5 (Giant SAXNU) | Hero Background Backdrop | `z-index: 5`, `mix-blend-mode: lighten`, subtle parallax slower than foreground laptop. |
| `side-profile.webp` | Shot 2 (Thin Side Profile) | Engineering / Thinness Reveal | Pitch-black seamless blend (`mix-blend-mode: lighten`) with radial mask fade on outer edges. |
| `chip-architecture.webp` | Shot 6 (16-Core Matrix) | Performance Bento Card (Large) | Full-bleed inside dark glass bento container, subtle scale scrub (`1.0 → 1.08`) on scroll. |
| `unibody-keyboard.webp` | Shot 3 (Top-Down Deck) | CNC Craft & Unibody Section | Scroll-scrubbed light sheen overlay sweeping diagonally across the aluminum deck. |
| `lineup-stage-bg.webp` | Shot 7 (3-Zone Laser Stage) | Pinned Horizontal Lineup Backdrop | Anchors the 3-model showcase stage; aligns crimson vertical laser beams with each model panel. |
| `front-studio.webp` | Shot 4 (Front Studio Shot) | Lineup Models (`Air 13`, `Pro 14`, `Studio 16`) | Scaled proportionally per model size (`0.88`, `0.95`, `1.05`) inside clickable showcase panels. |

> **Critical Blending Rule:** Never place a hard rectangular image box onto `#050507`. Always apply soft CSS radial edge masks (`mask-image: radial-gradient(...)`) or `mix-blend-mode: lighten` so dark studio renders melt organically into the obsidian canvas.

---

## 4. Layout & Structural Architecture

### 4.1 The Continuous Structural Grid (Fixes Fragmented Sections)
* Render a fixed/full-height **3-column or 4-column architectural hairline grid** (`1px dashed var(--grid-line)`) spanning continuously from Hero to Footer behind content (`pointer-events: none; z-index: 1`).
* Place tiny monospace `+` crosshair markers at major section intersections (`border-white/10`) to reinforce hardware precision.
* **Full-Bleed Discipline:** Break out of narrow boxed containers. Use `max-width: 1440px` or full-bleed `100vw` visual layers so the site feels cinematic, never cramped.

### 4.2 Floating Glass Navigation
* **Position:** Fixed top, centered or split left/right floating glassmorphic pills (`backdrop-filter: blur(16px)`, `border: 1px solid var(--border-subtle)`, `border-radius: 9999px`).
* **Left Pill:** Minimal `SAXNU` wordmark + links (`Architecture`, `Craft`, `Lineup`, `Compare`).
* **Right Pill:** Primary CTA (`Explore Models →`) with subtle crimson active hover glow.

---

## 5. Motion & Scroll Stack (60fps Performance First)

### 5.1 Approved Tech Stack
* **Framework:** Pure HTML/CSS/JS or React + Tailwind CSS (Vite/Next.js).
* **Smooth Scroll:** **Lenis** (`@studio-freight/lenis` or `lenis`).
* **Scroll Choreography:** **GSAP 3 + ScrollTrigger**.
* **Micro-Motion:** GSAP Timelines (or Anime.js for lightweight SVG/number ticks).
* **STRICTLY FORBIDDEN:** Three.js, React Three Fiber, Spline embeds, or heavy uncompressed `.mp4` background videos. Keep initial load fast and locked at 60fps.

### 5.2 Mandatory Lenis + GSAP Sync Pattern
Always bind Lenis to GSAP's ticker so pinned sections never jitter:
```javascript
const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

### 5.3 GPU-Only Animation Rule
* Animate **only** `transform` (`x`, `y`, `scale`, `rotate`), `opacity`, and `clip-path`.
* **Never** animate `top`, `left`, `width`, `height`, or `margin` during scroll.
* Use `gsap.matchMedia()` so desktop gets full **Pinned Horizontal Scroll**, while mobile (`< 768px`) gracefully converts to clean vertical snap/swipe cards without scroll-trap bugs.

---

## 6. Page Flow: The 6-Beat Conversion Story

This architecture merges high-converting direct-response psychology with continuous cinematic storytelling—no isolated hero, no sudden white blocks, no filler.

### BEAT 0: Preloader & Entrance (`0.0s – 1.2s`)
* Minimal pitch-black curtain with ticking monospace loader (`00% → 100%`) and hairline crimson progress bar.
* Sweeps upward (`clip-path`) to reveal the Hero Stage already breathing in motion.

### BEAT 1: Hero → Continuous Telemetry Bleed (Fixes Isolated Hero)
* **Visual Composition:**
  * *Layer 1 (Back):* Subtle radial crimson/amber atmospheric glow + `hero-wordmark-bg.webp` (`SAXNU` giant backdrop).
  * *Layer 2 (Centerpiece):* `hero-laptop.webp` floating at massive scale, overlapping the `SAXNU` text for true 3D depth.
  * *Layer 3 (HUD Corners):* Top-left `01 / FLAGSHIP SERIES`, bottom-left concise outcome headline (*"Peak workstation power. Zero fan noise."*), primary CTA (`Configure Yours →`) + secondary CTA (`Compare Lineup`), right-side floating glass telemetry widgets (`SIGNAL: 22H`, `THERMAL: 0dB IDLE`).
* **ScrollTrigger Choreography (`Hero → Beat 2`):**
  * As the user scrolls past the fold, the Hero **does not cut off**.
  * `hero-wordmark-bg.webp` fades and scales back (`scale: 1.15`, `opacity: 0.15`), while `hero-laptop.webp` smoothly glides down, scales to `0.78`, and shifts to the left column—handing off seamlessly into the **Proof & Core Specs** band (`22H Battery`, `16-Core Matrix`, `120Hz OLED`, `1.2kg Unibody`) with animated counter ticks.

### BEAT 2: Problem Contrast & Hardware Bento Matrix (`02 / ARCHITECTURE`)
* **Conversion Hook:** Briefly call out the real workstation frustrations (*thermal throttling mid-render, loud fans in quiet rooms, 4-hour battery anxiety*) paired immediately with SAXNU's hardware proof.
* **Asymmetric Dark Bento Grid:**
  * *Card 1 (Large 2x2):* `chip-architecture.webp` — **16-Core Matrix Engine** (sustained peak clocks without throttling).
  * *Card 2 (Wide):* `side-profile.webp` — **11.4mm Razor Chassis** (triple Thunderbolt + whisper vapor-chamber cooling).
  * *Card 3 (Tall/Square):* **22H Real-World Runtime** (minimal dot-matrix waveform visual + live metric).
  * *Card 4 (Square):* **120Hz Obsidian OLED** (true blacks, calibrated P3 gamut).

### BEAT 3: Unibody Craft Spotlight (`03 / CNC UNIBODY`)
* Full-width dark showcase anchored by `unibody-keyboard.webp` (*"Carved from one block of aerospace alloy."*).
* **ScrollTrigger Effect:** As the user scrolls through this beat, a diagonal specular light beam sweeps across the keyboard deck while 3 precision callout pins (`CNC Milled Edge`, `Zero-Flex Deck`, `Haptic Glass Trackpad`) fade in sequentially with hairline leader lines.

### BEAT 4: Pinned Horizontal Scroll — The Lineup (`04 / SELECT MACHINE`)
* **The Signature GSAP Mechanic (`Vertical → Horizontal → Vertical`):**
  * When Beat 4 enters viewport (`desktop >= 768px`), ScrollTrigger **pins** the section (`pin: true, scrub: 1`) and translates a `300vw` horizontal track from right to left as the user scrolls downward.
  * Background uses `lineup-stage-bg.webp` with subtle parallax movement and a persistent bottom progress bar (`01 / AIR 13` — `02 / PRO 14` — `03 / STUDIO 16`).
  * **3 Full-Viewport Clickable Model Panels:**
    1. **SAXNU Air 13** — *"Ultralight daily velocity."* | `₹99,900` | `12-Core · 22H · 1.1kg` | CTA: `View Air 13 →`
    2. **SAXNU Pro 14** *(Recommended Badge)* — *"Balanced flagship power."* | `₹1,49,900` | `16-Core · 20H · 120Hz` | CTA: `View Pro 14 →`
    3. **SAXNU Studio 16** — *"Desktop-class mobile rig."* | `₹2,19,900` | `16-Core Max · 64GB · 16" OLED` | CTA: `View Studio 16 →`
  * Once Panel 3 completes, the pin releases smoothly and normal vertical scrolling resumes.

### BEAT 5: Dark Obsidian Comparison & Buyer FAQs (`05 / COMPARE & CLARITY`)
* **Strict Rule:** Keep this section **100% Dark Obsidian** (never switch to a white background).
* **Spec Comparison Table:** Minimal hairline grid comparing `Air 13`, `Pro 14`, and `Studio 16`. Highlight the `Pro 14` column with a subtle crimson top accent bar and `rgba(255, 30, 39, 0.05)` tint.
* **Objection-Handling Accordion (5 Concise FAQs):** Address warranty, thermal noise, shipping/returns, upgradeability, and Linux/dev compatibility with smooth GSAP height/opacity transitions.

### BEAT 6: Final Spotlight CTA & Minimal Wordmark Footer (`06 / ENTER SAXNU`)
* **Spotlight Band:** Focused radial crimson glow behind centered headline (*"Build your SAXNU."*), short reassurance line (*"3-year hardware warranty · 14-day risk-free trial · Ships in 48 hours"*), and bold primary CTA (`Configure Your Model →`).
* **Footer:** Clean structured navigation columns (`Models`, `Engineering`, `Support`, `Legal`) above a massive, edge-to-edge low-opacity geometric `SAXNU` wordmark watermark.

---

## 7. Copywriting & Conversion Hygiene Rules

* **Ban AI Buzzwords:** Never use *"revolutionary"*, *"seamless"*, *"next-gen"*, *"unlock your potential"*, *"game-changing"*, or *"elevate your workflow"*.
* **Outcome + Number First:** Every claim must be concrete (e.g., *"Silent under 8K export"*, *"22 hours unplugged"*, *"11.4mm milled aluminum"*).
* **CTA Consistency:** Every product card and CTA button must look clickable, tactile (subtle scale + crimson glow on hover), and cleanly routed (`href="#configure-pro-14"` or `/models/pro-14`).
* **No Lazy Placeholders:** Never output `// add more specs here` or dummy Lorem Ipsum.

---

## 8. AI Agent Pre-Flight Checklist (Verify Before Finishing)

1. [ ] Is the entire site strictly Dark Obsidian (`#050507`/`#000000`) with zero harsh white sections?
2. [ ] Is crimson red (`#FF1E27`) restrained to ≤10% of the visual area (glows, active states, primary CTA)?
3. [ ] Does the Hero laptop cleanly overlap the giant `SAXNU` wordmark and physically animate/bleed into Beat 2 on scroll?
4. [ ] Is the continuous vertical hairline grid (`1px dashed rgba(255,255,255,0.08)`) visible across sections?
5. [ ] Is Lenis hooked into `gsap.ticker` with `lagSmoothing(0)`?
6. [ ] Does Beat 4 execute a smooth Pinned Horizontal Scroll on desktop and clean vertical layout via `gsap.matchMedia()` on mobile?
7. [ ] Are all 7 assets blended cleanly without hard black rectangular borders?
8. [ ] Is zero Three.js / heavy WebGL code included?