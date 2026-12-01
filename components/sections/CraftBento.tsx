"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const PROFILE_CALLOUTS = [
  {
    code: "01",
    label: "11.4MM PROFILE",
    detail: "Single-piece vapor chamber chassis",
    position: "lg:left-[8%] lg:top-[16%]",
    lineDirection: "down" as const,
  },
  {
    code: "02",
    label: "TRIPLE THUNDERBOLT 5",
    detail: "120 Gbps bidirectional lane matrix",
    position: "lg:left-[18%] lg:bottom-[14%]",
    lineDirection: "up" as const,
  },
  {
    code: "03",
    label: "CNC OBSIDIAN ALLOY",
    detail: "Micro-bead blasted AL-7075 billet",
    position: "lg:right-[9%] lg:top-[22%]",
    lineDirection: "down" as const,
  },
] as const;

const UNIBODY_PINS = [
  { code: "01", label: "CNC MILLED EDGE", detail: "0.02mm chamfer tolerance" },
  { code: "02", label: "ZERO-FLEX DECK", detail: "Unibody structural ribs" },
  {
    code: "03",
    label: "HAPTIC GLASS TRACKPAD",
    detail: "Force-sensing solid-state actuator",
  },
] as const;

const ACOUSTIC_BARS = [
  16, 12, 10, 8, 7, 6, 8, 6, 5, 7, 6, 5, 6, 8, 5, 4, 6, 5, 4, 5, 4, 6, 4, 4,
] as const;

const ENDURANCE_CELLS = [
  2, 2, 2, 2, 2, 2, 1, 1,
  2, 2, 2, 2, 2, 2, 1, 1,
  2, 2, 2, 2, 1, 1, 1, 0,
] as const;

export function CraftBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const sideProfileImgRef = useRef<HTMLDivElement>(null);
  const chipZoomRef = useRef<HTMLDivElement>(null);
  const deckSheenRef = useRef<HTMLDivElement>(null);
  const deckStageRef = useRef<HTMLDivElement>(null);
  const profileStageRef = useRef<HTMLDivElement>(null);
  const bentoStageRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    let cancelled = false;
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          // Part A: Side-profile horizontal scroll-scrubbed drift
          if (sideProfileImgRef.current && profileStageRef.current) {
            gsap.fromTo(
              sideProfileImgRef.current,
              { xPercent: -5 },
              {
                xPercent: 5,
                ease: "none",
                scrollTrigger: {
                  trigger: profileStageRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              },
            );
          }

          // Part B: 16-Core Matrix subtle scroll zoom (1.0 -> 1.08)
          if (chipZoomRef.current && bentoStageRef.current) {
            gsap.fromTo(
              chipZoomRef.current,
              { scale: 1 },
              {
                scale: 1.08,
                ease: "none",
                scrollTrigger: {
                  trigger: bentoStageRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              },
            );
          }

          // Part C: Diagonal metallic specular sheen sweep across keyboard deck
          if (deckSheenRef.current && deckStageRef.current) {
            gsap.fromTo(
              deckSheenRef.current,
              { xPercent: -135 },
              {
                xPercent: 215,
                ease: "none",
                scrollTrigger: {
                  trigger: deckStageRef.current,
                  start: "top 85%",
                  end: "bottom 20%",
                  scrub: 1,
                },
              },
            );
          }
        },
      );
    }, sectionRef);

    const safeRefresh = () => {
      if (cancelled) return;
      requestAnimationFrame(() => {
        if (!cancelled) {
          ScrollTrigger.refresh();
        }
      });
    };

    safeRefresh();
    document.fonts?.ready?.then(safeRefresh).catch(() => {});

    return () => {
      cancelled = true;
      mm.revert();
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  const handleCardPointerMove = (event: PointerEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="relative z-20 w-full scroll-mt-24 border-t border-white/[0.06] py-20 md:py-28"
    >
      <div className="saxnu-frame space-y-24 md:space-y-32">
        {/* PART A: 02 / ARCHITECTURE — Thin Side Profile + Floating Callouts */}
        <div ref={profileStageRef}>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs text-crimson" aria-hidden="true">
                  +
                </span>
                <span className="type-label text-[#9898A3]">
                  02 / ARCHITECTURE
                </span>
              </div>
              <h2 className="heading-display mt-4 text-[clamp(2.25rem,5vw,4.5rem)] uppercase text-primary">
                SILENT POWER.
                <br />
                ZERO THROTTLE.
              </h2>
            </div>
            <p className="body-copy max-w-[44ch] text-[15px] leading-relaxed text-[#9898A3] md:text-base">
              Conventional rigs throttle mid-render and scream in quiet rooms. SAXNU pairs a sealed dual-phase vapor chamber with 11.4mm milled billet aluminum.
            </p>
          </div>

          <div className="relative mt-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-surface/60 px-4 py-10 sm:px-8 lg:min-h-[410px] lg:py-10">
            <div
              aria-hidden="true"
              className="glow-crimson-radial pointer-events-none absolute inset-0 opacity-70"
            />

            {/* Side Profile Laptop Render with Scroll-Scrubbed Drift */}
            <div className="relative flex min-h-[220px] items-center justify-center lg:min-h-[300px]">
              <div
                ref={sideProfileImgRef}
                className="relative w-full max-w-[920px] will-change-transform"
              >
                <Image
                  src="/images/side-profile.webp"
                  alt="SAXNU 11.4mm ultra-thin anodized side profile showing triple Thunderbolt 5 ports"
                  width={2752}
                  height={1536}
                  sizes="(min-width: 1024px) 82vw, 96vw"
                  className="mask-radial-obsidian h-auto w-full select-none object-contain mix-blend-lighten"
                />
              </div>
            </div>

            {/* Desktop Floating Hairline Callouts */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:pointer-events-none lg:mt-0">
              {PROFILE_CALLOUTS.map((item) => (
                <div
                  key={item.code}
                  className={`rounded-xl border border-white/10 bg-[#0A0A0E]/85 p-3.5 backdrop-blur-md lg:absolute lg:w-auto lg:min-w-[230px] lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none ${item.position}`}
                >
                  {item.lineDirection === "up" ? (
                    <div
                      aria-hidden="true"
                      className="mb-2 hidden flex-col items-start lg:flex"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-crimson shadow-[0_0_8px_rgba(255,30,39,0.9)]" />
                      <span className="ml-[2.5px] h-8 w-px bg-gradient-to-b from-crimson/80 to-white/15" />
                    </div>
                  ) : null}

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-crimson">
                      [{item.code}]
                    </span>
                    <span className="type-label text-[11px] text-primary">
                      {item.label}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-[#9898A3]">
                    {item.detail}
                  </p>

                  {item.lineDirection === "down" ? (
                    <div
                      aria-hidden="true"
                      className="mt-2 hidden flex-col items-start lg:flex"
                    >
                      <span className="ml-[2.5px] h-8 w-px bg-gradient-to-t from-crimson/80 to-white/15" />
                      <span className="h-1.5 w-1.5 rounded-full bg-crimson shadow-[0_0_8px_rgba(255,30,39,0.9)]" />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PART B: Dark Asymmetric Bento Grid */}
        <div ref={bentoStageRef} className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Card 1 (Large 7x2 Hero Bento Tile): 16-Core Matrix Engine */}
          <article
            onPointerMove={handleCardPointerMove}
            className="bento-card group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8 lg:col-span-7 lg:row-span-2 lg:min-h-[490px]"
          >
            <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
              <div ref={chipZoomRef} className="h-full w-full will-change-transform">
                <Image
                  src="/images/chip-matrix.webp"
                  alt="Macro view of the 16-Core Matrix Engine and dual vapor cooling array"
                  fill
                  sizes="(min-width: 1024px) 58vw, 96vw"
                  className="object-cover opacity-75 transition-opacity duration-500 group-hover:opacity-90"
                />
              </div>
            </div>

            {/* Bottom-Up Contrast Scrim Over Chip Render */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(5,5,7,0.95) 0%, rgba(5,5,7,0.6) 45%, transparent 100%)",
              }}
            />

            <div className="relative z-10 flex items-center justify-between gap-3">
              <span className="type-label inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#050507]/75 px-3 py-1 text-[11px] text-primary backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
                SYS.ARCH // MATRIX
              </span>
              <span className="type-label text-[11px] text-primary/80">
                400 GB/S UNIFIED
              </span>
            </div>

            <div className="relative z-10 mt-auto pt-36">
              <h3 className="wordmark text-2xl leading-tight tracking-[0.06em] text-primary sm:text-3xl">
                16-CORE MATRIX ENGINE
              </h3>
              <p className="body-copy mt-3 max-w-[48ch] text-sm leading-relaxed text-[#9898A3] sm:text-[15px]">
                Twelve performance cores and four efficiency cores bonded straight to a vacuum-sealed copper vapor array for sustained 4.8 GHz peak clocks.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                <span className="type-label rounded-full border border-white/10 bg-[#050507]/70 px-3 py-1 text-[10px] text-primary/90">
                  85W SUSTAINED TDP
                </span>
                <span className="type-label rounded-full border border-white/10 bg-[#050507]/70 px-3 py-1 text-[10px] text-primary/90">
                  0% CLOCK DROP @ 60 MIN
                </span>
              </div>
            </div>
          </article>

          {/* Card 2 (Right Top 5x1): Acoustic Floor */}
          <article
            onPointerMove={handleCardPointerMove}
            className="bento-card flex flex-col justify-between rounded-2xl p-6 sm:p-7 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="type-label text-[11px] text-[#9898A3]">
                ACOUSTICS // THERMAL
              </span>
              <span className="type-label text-[11px] text-crimson">
                FANLESS IDLE
              </span>
            </div>

            <div className="my-5 flex items-end justify-between gap-4">
              <p className="type-metric text-4xl text-primary sm:text-5xl">
                0 dB IDLE
              </p>
              <div className="flex h-9 items-end gap-[3px]" aria-hidden="true">
                {ACOUSTIC_BARS.map((height, idx) => (
                  <span
                    key={idx}
                    className={`w-[3px] rounded-full ${
                      idx < 5 ? "bg-crimson/85" : "bg-white/20"
                    }`}
                    style={{ height: `${height * 2}px` }}
                  />
                ))}
              </div>
            </div>

            <p className="body-copy text-sm leading-relaxed text-[#9898A3]">
              Twin asymmetric blower fins stay completely parked during coding, compilation, and 4K timeline scrubbing.
            </p>
          </article>

          {/* Card 3 (Right Bottom 5x1): Battery Endurance */}
          <article
            onPointerMove={handleCardPointerMove}
            className="bento-card flex flex-col justify-between rounded-2xl p-6 sm:p-7 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="type-label text-[11px] text-[#9898A3]">
                POWER // SILICON-ANODE
              </span>
              <span className="type-label text-[11px] text-primary/80">
                99.6 WH · 140W PD
              </span>
            </div>

            <div className="my-5 flex items-center justify-between gap-4">
              <p className="type-metric text-4xl text-primary sm:text-5xl">
                22H
              </p>
              <div className="grid grid-cols-8 gap-1.5" aria-hidden="true">
                {ENDURANCE_CELLS.map((cell, idx) => (
                  <span
                    key={idx}
                    className={
                      cell === 2
                        ? "h-1.5 w-1.5 rounded-[1px] bg-crimson shadow-[0_0_6px_rgba(255,30,39,0.8)]"
                        : cell === 1
                          ? "h-1.5 w-1.5 rounded-[1px] bg-primary/70"
                          : "h-1.5 w-1.5 rounded-[1px] bg-white/15"
                    }
                  />
                ))}
              </div>
            </div>

            <p className="body-copy text-sm leading-relaxed text-[#9898A3]">
              Full workday unplugged with 50% rapid replenishment in 28 minutes over Thunderbolt 5 or MagCharge.
            </p>
          </article>

          {/* Card 4 (Bottom Full-Span 12x1 Strip): OLED Contrast */}
          <article
            onPointerMove={handleCardPointerMove}
            className="bento-card top-edge-specular flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 lg:col-span-12 lg:flex-row lg:items-center"
          >
            <div className="max-w-[54ch]">
              <span className="type-label text-[11px] text-crimson">
                DISPLAY // TANDEM OBSIDIAN OLED
              </span>
              <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                1,000,000:1 true obsidian contrast at 120Hz.
              </h3>
              <p className="body-copy mt-2 text-sm leading-relaxed text-[#9898A3]">
                Dual-stack emissive OLED with 1,600 nits peak HDR output, 0.2ms pixel response, and factory Delta E below 0.8 across DCI-P3.
              </p>
            </div>

            <div className="grid shrink-0 grid-cols-3 gap-4 border-t border-white/[0.08] pt-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <span className="type-label block text-[10px] text-[#9898A3]">
                  REFRESH
                </span>
                <span className="type-metric mt-1 block text-2xl text-primary sm:text-3xl">
                  120HZ
                </span>
              </div>
              <div>
                <span className="type-label block text-[10px] text-[#9898A3]">
                  PEAK HDR
                </span>
                <span className="type-metric mt-1 block text-2xl text-primary sm:text-3xl">
                  1600
                </span>
              </div>
              <div>
                <span className="type-label block text-[10px] text-[#9898A3]">
                  CALIBRATION
                </span>
                <span className="type-metric mt-1 block text-2xl text-primary sm:text-3xl">
                  &lt;0.8ΔE
                </span>
              </div>
            </div>
          </article>
        </div>

        {/* PART C: 03 / UNIBODY CRAFT — Keyboard Deck with Scroll-Scrubbed Specular Sheen */}
        <div id="unibody-craft" className="scroll-mt-24">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs text-crimson" aria-hidden="true">
                  +
                </span>
                <span className="type-label text-[#9898A3]">
                  03 / UNIBODY CRAFT
                </span>
              </div>
              <h2 className="heading-display mt-4 text-[clamp(2.1rem,4.5vw,4rem)] uppercase text-primary">
                CARVED FROM ONE BLOCK.
              </h2>
            </div>
            <p className="body-copy max-w-[44ch] text-[15px] leading-relaxed text-[#9898A3] md:text-base">
              Five-axis CNC milling sculpts the palm rest, speaker grilles, and recessed scissor deck out of a single anodized billet.
            </p>
          </div>

          <div
            ref={deckStageRef}
            className="relative mt-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-surface/60"
          >
            {/* Keyboard Deck Render */}
            <div className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden">
              <Image
                src="/images/keyboard-deck.webp"
                alt="Top-down view of the SAXNU anodized unibody aluminum keyboard deck"
                fill
                sizes="(min-width: 1024px) 92vw, 96vw"
                className="mask-radial-obsidian object-cover mix-blend-lighten"
              />

              {/* Scroll-Scrubbed Diagonal Metallic Specular Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <div
                  ref={deckSheenRef}
                  className="absolute -inset-y-1/2 left-0 w-[34%] rotate-[22deg] will-change-transform motion-reduce:hidden"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 36%, rgba(255,255,255,0.22) 50%, rgba(255,30,39,0.16) 56%, rgba(255,255,255,0.06) 66%, transparent 100%)",
                  }}
                />
              </div>
            </div>

            {/* 3 Unibody Precision Pins */}
            <div className="grid divide-y divide-white/[0.08] border-t border-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
              {UNIBODY_PINS.map((pin) => (
                <div key={pin.code} className="p-5 sm:p-6">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-crimson">
                      + {pin.code}
                    </span>
                    <span className="type-label text-[11px] text-primary">
                      {pin.label}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-xs text-[#9898A3]">
                    {pin.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
