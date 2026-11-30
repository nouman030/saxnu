"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { animate, createScope, stagger } from "animejs";
import { HERO_TELEMETRY_CARDS, type TelemetrySpecCard } from "@/lib/products";
import { HeroWordmarkBackdrop } from "@/components/sections/HeroWordmarkBackdrop";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase, DrawSVGPlugin, SplitText);
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const METRIC_TARGETS: Record<
  string,
  { end: number; suffix: string; pad: number }
> = {
  battery: { end: 22, suffix: "H", pad: 2 },
  matrix: { end: 16, suffix: "-CORE", pad: 2 },
  display: { end: 120, suffix: "HZ", pad: 3 },
};

function DotMatrixIndicator({
  pattern,
  cardId,
}: {
  pattern: number[];
  cardId: string;
}) {
  return (
    <div
      data-matrix-grid={cardId}
      className="grid shrink-0 grid-cols-8 gap-1"
      aria-hidden="true"
    >
      {pattern.map((intensity, index) => (
        <span
          key={index}
          data-matrix-dot
          className={
            intensity === 2
              ? "h-1 w-1 rounded-[1px] bg-crimson shadow-[0_0_6px_rgba(255,30,39,0.75)]"
              : intensity === 1
                ? "h-1 w-1 rounded-[1px] bg-primary/75"
                : "h-1 w-1 rounded-[1px] bg-white/15"
          }
        />
      ))}
    </div>
  );
}

function TelemetryCard({
  card,
  cardRef,
  metricRef,
  onIgnite,
}: {
  card: TelemetrySpecCard;
  cardRef: (el: HTMLElement | null) => void;
  metricRef: (el: HTMLSpanElement | null) => void;
  onIgnite: (cardEl: HTMLElement) => void;
}) {
  return (
    <article
      ref={cardRef}
      onMouseEnter={(e) => onIgnite(e.currentTarget)}
      className="hero-telemetry-card-initial glass-telemetry-card top-edge-specular flex flex-col justify-between rounded-2xl p-4 transition-colors duration-300 hover:border-white/20 xl:p-5"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-crimson shadow-[0_0_8px_rgba(255,30,39,0.75)]"
              aria-hidden="true"
            />
            <span className="type-label truncate text-[11px] text-secondary">
              {card.code}
            </span>
          </div>
          <DotMatrixIndicator pattern={card.matrixPattern} cardId={card.id} />
        </div>

        <div className="mt-2.5 flex items-baseline justify-between gap-3 xl:mt-3.5">
          <span
            ref={metricRef}
            className="type-metric whitespace-nowrap text-[clamp(1.65rem,2.4vw,2.35rem)] text-primary"
          >
            {card.metric}
          </span>
          <span className="type-label text-right text-[10px] text-primary/75">
            {card.unit}
          </span>
        </div>

        <h2 className="mt-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-primary/90 xl:mt-2">
          {card.title}
        </h2>

        <p className="body-copy mt-1.5 text-[12.5px] leading-relaxed text-secondary xl:mt-2 xl:text-[13px]">
          {card.description}
        </p>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-2 xl:mt-3.5 xl:pt-2.5">
        <span className="type-label truncate text-[10px] text-secondary/90">
          {card.secondaryMetric}
        </span>
        <span
          className="type-label shrink-0 text-[10px] text-crimson"
          aria-hidden="true"
        >
          NOMINAL
        </span>
      </div>
    </article>
  );
}

export function HeroGlide() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const parallaxGlowRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const parallaxBackdropRef = useRef<HTMLDivElement>(null);
  const laptopStageRef = useRef<HTMLDivElement>(null);
  const parallaxLaptopRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const dockedHudRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const metricRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const igniteCardMatrix = (cardEl: HTMLElement) => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const dots = cardEl.querySelectorAll("[data-matrix-dot]");
    if (dots.length === 0) return;

    animate(dots, {
      scale: [0.35, 1.25, 1],
      opacity: [0.25, 1],
      duration: 420,
      ease: "out(3)",
      delay: stagger(16, { grid: [8, 3], from: "first" }),
    });
  };

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    let cancelled = false;
    const motionAllowed = window.matchMedia(
      "(prefers-reduced-motion: no-preference)",
    ).matches;

    if (!motionAllowed) {
      return;
    }

    CustomEase.create("saxnu-precision", "M0,0 C0.16,1 0.3,1 1,1");

    let metricsCounted = false;

    // 1. Anime.js v4 Scope: Subtle architectural monolith rim light settle & telemetry reveal helpers
    const animeScope = createScope({ root: section }).add(() => {
      const rimEl = section.querySelector(".hero-monolith-rim");
      if (rimEl) {
        animate(rimEl, {
          opacity: [0.55, 1],
          duration: 900,
          ease: "out(3)",
        });
      }
    });

    const triggerTelemetryMetrics = () => {
      if (metricsCounted || cancelled) return;
      metricsCounted = true;

      HERO_TELEMETRY_CARDS.forEach((card, index) => {
        const el = metricRefs.current[index];
        const cfg = METRIC_TARGETS[card.id];
        if (el && cfg) {
          const counter = { value: 0 };
          animate(counter, {
            value: cfg.end,
            duration: 780,
            delay: index * 120,
            ease: "out(3)",
            onUpdate: () => {
              const rounded = Math.round(counter.value);
              const formatted = String(rounded).padStart(cfg.pad, "0");
              el.textContent = `${formatted}${cfg.suffix}`;
            },
          });
        }

        const cardEl = cardRefs.current[index];
        if (cardEl) {
          const dots = cardEl.querySelectorAll("[data-matrix-dot]");
          if (dots.length > 0) {
            animate(dots, {
              scale: [0.2, 1.2, 1],
              opacity: [0.2, 1],
              duration: 460,
              ease: "out(3)",
              delay: stagger(18, {
                grid: [8, 3],
                from: "first",
                start: index * 110,
              }),
            });
          }
        }
      });
    };

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // 2. Hero Arrival Choreography: Subtle horizontal datum hairlines + SplitText reveal
      const drawPaths = section.querySelectorAll(".hud-draw-line");
      if (drawPaths.length > 0) {
        gsap.from(drawPaths, {
          drawSVG: 0,
          duration: 1.0,
          stagger: 0.08,
          ease: "saxnu-precision",
        });
      }

      if (headlineRef.current) {
        const headlineTarget = headlineRef.current;
        document.fonts?.ready
          ?.then(() => {
            if (cancelled) return;
            SplitText.create(headlineTarget, {
              type: "lines,words",
              mask: "lines",
              autoSplit: true,
              onSplit(self) {
                return gsap.from(self.words, {
                  yPercent: 108,
                  duration: 0.75,
                  stagger: 0.06,
                  ease: "saxnu-precision",
                });
              },
            });
          })
          .catch(() => {});
      }

      // 3. Pointer 3D Depth Parallax (gsap.quickTo on fine pointers)
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const moveGlowX = parallaxGlowRef.current
          ? gsap.quickTo(parallaxGlowRef.current, "x", {
              duration: 0.65,
              ease: "power3.out",
            })
          : null;
        const moveGlowY = parallaxGlowRef.current
          ? gsap.quickTo(parallaxGlowRef.current, "y", {
              duration: 0.65,
              ease: "power3.out",
            })
          : null;

        const moveBackX = parallaxBackdropRef.current
          ? gsap.quickTo(parallaxBackdropRef.current, "x", {
              duration: 0.7,
              ease: "power3.out",
            })
          : null;
        const moveBackY = parallaxBackdropRef.current
          ? gsap.quickTo(parallaxBackdropRef.current, "y", {
              duration: 0.7,
              ease: "power3.out",
            })
          : null;
        const tiltBackY = parallaxBackdropRef.current
          ? gsap.quickTo(parallaxBackdropRef.current, "rotationY", {
              duration: 0.75,
              ease: "power3.out",
            })
          : null;

        const moveLapX = parallaxLaptopRef.current
          ? gsap.quickTo(parallaxLaptopRef.current, "x", {
              duration: 0.55,
              ease: "power3.out",
            })
          : null;
        const moveLapY = parallaxLaptopRef.current
          ? gsap.quickTo(parallaxLaptopRef.current, "y", {
              duration: 0.55,
              ease: "power3.out",
            })
          : null;
        const tiltLapY = parallaxLaptopRef.current
          ? gsap.quickTo(parallaxLaptopRef.current, "rotationY", {
              duration: 0.6,
              ease: "power3.out",
            })
          : null;

        const onPointerMove = (e: PointerEvent) => {
          const rect = stage.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;

          moveGlowX?.(nx * 44);
          moveGlowY?.(ny * 28);

          moveBackX?.(nx * -14);
          moveBackY?.(ny * -9);
          tiltBackY?.(nx * 2.2);

          moveLapX?.(nx * 24);
          moveLapY?.(ny * 14);
          tiltLapY?.(nx * 3.2);
        };

        const onPointerLeave = () => {
          moveGlowX?.(0);
          moveGlowY?.(0);
          moveBackX?.(0);
          moveBackY?.(0);
          tiltBackY?.(0);
          moveLapX?.(0);
          moveLapY?.(0);
          tiltLapY?.(0);
        };

        stage.addEventListener("pointermove", onPointerMove, { passive: true });
        stage.addEventListener("pointerleave", onPointerLeave);

        return () => {
          stage.removeEventListener("pointermove", onPointerMove);
          stage.removeEventListener("pointerleave", onPointerLeave);
        };
      });

      // 4. Desktop Pinned Hero-to-Specs Continuous ScrollTrigger Choreography
      mm.add("(min-width: 1024px)", () => {
        const cards = cardRefs.current.filter(
          (node): node is HTMLElement => node !== null,
        );

        gsap.set(cards, { x: 96, autoAlpha: 0 });
        if (dockedHudRef.current) {
          gsap.set(dockedHudRef.current, { y: 18, autoAlpha: 0 });
        }
        if (progressFillRef.current) {
          gsap.set(progressFillRef.current, { scaleX: 0 });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 1.2)}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (self.progress >= 0.34) {
                triggerTelemetryMetrics();
              }
            },
          },
        });

        // 0% -> 36%: Hero copy and scroll indicator drift upward and fade out
        if (copyRef.current) {
          tl.to(
            copyRef.current,
            {
              y: -56,
              autoAlpha: 0,
              ease: "power2.in",
              duration: 0.36,
            },
            0,
          );
        }

        if (scrollHintRef.current) {
          tl.to(
            scrollHintRef.current,
            {
              y: -28,
              autoAlpha: 0,
              ease: "power2.in",
              duration: 0.25,
            },
            0,
          );
        }

        // 0% -> 85%: Metallic SAXNU backdrop scales up and dims into obsidian
        if (backdropRef.current) {
          tl.to(
            backdropRef.current,
            {
              scale: 1.15,
              opacity: 0.14,
              ease: "none",
              duration: 0.85,
            },
            0,
          );
        }

        if (glowRef.current) {
          tl.to(
            glowRef.current,
            {
              scale: 1.18,
              opacity: 0.45,
              ease: "none",
              duration: 0.85,
            },
            0,
          );
        }

        // 4% -> 85%: Hero laptop scales down, shifts left, and tilts slightly
        if (laptopStageRef.current) {
          tl.to(
            laptopStageRef.current,
            {
              x: () => -Math.min(window.innerWidth * 0.22, 315),
              y: () => Math.round(window.innerHeight * 0.06),
              scale: 0.78,
              rotate: -3.5,
              ease: "power2.inOut",
              duration: 0.82,
            },
            0.04,
          );
        }

        // 28% -> 90%: 3 dark-glass telemetry cards glide in sequentially from right
        if (cards.length > 0) {
          tl.to(
            cards,
            {
              x: 0,
              autoAlpha: 1,
              ease: "power3.out",
              duration: 0.42,
              stagger: 0.14,
            },
            0.28,
          );
        }

        // 56% -> 92%: Left docked chassis telemetry readout fades in below laptop
        if (dockedHudRef.current) {
          tl.to(
            dockedHudRef.current,
            {
              y: 0,
              autoAlpha: 1,
              ease: "power2.out",
              duration: 0.34,
            },
            0.56,
          );
        }

        // 0% -> 96%: Minimal scrub progress bar along bottom edge
        if (progressFillRef.current) {
          tl.to(
            progressFillRef.current,
            {
              scaleX: 1,
              ease: "none",
              duration: 0.96,
            },
            0,
          );
        }

        // 95% -> 100%: Short settle beat before releasing pin
        tl.to({}, { duration: 0.05 }, 0.95);
      });

      // Mobile (< 1024px): Trigger Anime.js counter + LED matrix once cards enter viewport
      mm.add("(max-width: 1023px)", () => {
        const firstCard = cardRefs.current[0];
        if (!firstCard) return;
        ScrollTrigger.create({
          trigger: firstCard,
          start: "top 88%",
          once: true,
          onEnter: triggerTelemetryMetrics,
        });
      });
    }, sectionRef);

    return () => {
      cancelled = true;
      animeScope.revert();
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="system"
      ref={sectionRef}
      className="relative w-full overflow-x-clip"
    >
      <div
        ref={stageRef}
        className="hero-pinned-stage relative w-full"
        style={{ perspective: "1400px" }}
      >
        {/* Hero Stage Viewport Frame */}
        <div className="hero-canvas-frame relative flex w-full flex-col justify-between pb-10 pt-24 lg:pb-10 lg:pt-28">
          {/* Subtle Film Grain Layer */}
          <div
            className="film-grain pointer-events-none absolute inset-0 z-0"
            aria-hidden="true"
          />

          {/* Ambient Radial Crimson Glow behind Hero Backdrop */}
          <div
            ref={glowRef}
            className="pointer-events-none absolute inset-0 z-0"
            aria-hidden="true"
          >
            <div
              ref={parallaxGlowRef}
              className="glow-crimson-radial h-full w-full will-change-transform"
            />
          </div>

          {/* Layer 1 (Back): Live Typographic Metallic SAXNU Backdrop */}
          <div
            ref={backdropRef}
            className="pointer-events-none absolute inset-x-0 top-14 z-0 flex h-[44svh] items-center justify-center lg:inset-0 lg:h-full"
            aria-hidden="true"
          >
            <div
              ref={parallaxBackdropRef}
              className="mask-radial-obsidian flex w-full items-center justify-center will-change-transform lg:-translate-y-[12vh]"
            >
              <HeroWordmarkBackdrop />
            </div>
          </div>

          {/* Layer 2 (Centerpiece): Floating Cutout Laptop */}
          <div className="relative z-20 flex min-h-[36svh] items-center justify-center pt-4 sm:min-h-[42svh] lg:pointer-events-none lg:absolute lg:inset-0 lg:min-h-0 lg:pt-0">
            <div
              ref={laptopStageRef}
              className="relative flex w-full items-center justify-center will-change-transform lg:-translate-y-[11vh] lg:translate-x-[3%]"
            >
              <div
                ref={parallaxLaptopRef}
                className="flex w-full items-center justify-center will-change-transform"
              >
                <div className="animate-hero-levitate flex w-full items-center justify-center">
                  <Image
                    src="/images/hero-laptop.png"
                    alt="SAXNU Pro 14 anodized obsidian workstation floating at three-quarter angle"
                    width={2400}
                    height={1320}
                    priority
                    fetchPriority="high"
                    sizes="(min-width: 1280px) 66vw, (min-width: 1024px) 70vw, 92vw"
                    className="h-auto max-h-[38svh] w-auto max-w-[90vw] -translate-x-[4%] select-none object-contain drop-shadow-[0_38px_64px_rgba(0,0,0,0.85)] lg:max-h-[46svh] lg:max-w-[min(66vw,860px)] lg:-translate-x-[6%] xl:max-h-[52svh] xl:max-w-[940px]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Foreground Content Frame Aligned to 4-Column Architectural Grid */}
          <div className="saxnu-frame relative z-30 flex flex-1 flex-col justify-end">
            {/* Desktop Docked Left Column HUD (Visible at 56% -> 100% Scrub) */}
            <div
              ref={dockedHudRef}
              className="pointer-events-none hidden lg:absolute lg:bottom-6 lg:left-0 lg:flex lg:max-w-[440px] lg:flex-col lg:gap-2 lg:opacity-0 xl:bottom-8"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="font-mono text-xs text-crimson"
                  aria-hidden="true"
                >
                  +
                </span>
                <span className="type-label text-[11px] text-secondary">
                  01 / TELEMETRY LOCK · PRO 14 CHASSIS
                </span>
              </div>
              <p className="font-display text-xl font-semibold tracking-tight text-primary">
                Zero thermal compromise at sustained peak clock.
              </p>
              <p className="type-label text-[11px] text-secondary/85">
                11.4MM AL-7075 UNIBODY · 0dB IDLE · 1.45 KG
              </p>
            </div>

            {/* Bottom Bar: Editorial Copy (Left) + Scroll Indicator (Right) */}
            <div className="mt-6 flex flex-col justify-between gap-8 lg:mt-auto lg:flex-row lg:items-end">
              <div ref={copyRef} className="relative max-w-[560px]">
                <div className="mb-3 flex items-center gap-2.5">
                  <span
                    className="font-mono text-xs text-crimson"
                    aria-hidden="true"
                  >
                    +
                  </span>
                  <span className="type-label text-secondary">
                    01 / PRECISION
                  </span>
                  <span className="h-px w-8 bg-white/15" aria-hidden="true" />
                </div>

                <h1
                  ref={headlineRef}
                  className="heading-display text-[clamp(2rem,4vw,4rem)] uppercase text-primary"
                >
                  PRECISION.
                  <br />
                  ENGINEERED QUIETLY.
                </h1>

                <p className="body-copy mt-3.5 max-w-[44ch] text-[15px] leading-relaxed text-secondary md:text-base">
                  Carved from one block of anodized alloy for silent sustained compute and 22 hours unplugged.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <a
                    href="#lineup"
                    className="cta-sheen group inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-white/15 bg-primary px-6 py-2.5 text-sm font-semibold tracking-tight text-obsidian transition-[background-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white hover:shadow-[0_0_28px_rgba(255,30,39,0.3)] active:scale-[0.98]"
                  >
                    <span>Explore Lineup</span>
                    <svg
                      viewBox="0 0 16 16"
                      className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4.5 4.5L11.5 11.5M11.5 11.5H5.5M11.5 11.5V5.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                  <span className="type-label text-[11px] text-secondary">
                    AIR 13 · PRO 14 · STUDIO 16
                  </span>
                </div>
              </div>

              {/* Bottom-Right Minimal Scroll Indicator (Hidden under Reduced Motion) */}
              <div
                ref={scrollHintRef}
                className="hidden items-center gap-3 motion-reduce:hidden lg:flex"
                aria-hidden="true"
              >
                <span className="type-label text-[11px] text-secondary">
                  SCROLL TO INSPECT
                </span>
                <div className="relative flex h-10 w-px justify-center overflow-hidden bg-white/15">
                  <span className="animate-scroll-tick h-3 w-px bg-crimson shadow-[0_0_8px_rgba(255,30,39,0.9)]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Dark-Glass Telemetry Cards (Right Overlay on Motion Desktop, Clean Flow Grid on Mobile & Reduced Motion) */}
        <div className="saxnu-frame hero-telemetry-wrap relative z-30">
          <div className="hero-telemetry-rail pointer-events-auto grid gap-3.5 pb-12 lg:pb-0">
            {HERO_TELEMETRY_CARDS.map((card, index) => (
              <TelemetryCard
                key={card.id}
                card={card}
                cardRef={(el) => {
                  cardRefs.current[index] = el;
                }}
                metricRef={(el) => {
                  metricRefs.current[index] = el;
                }}
                onIgnite={igniteCardMatrix}
              />
            ))}
          </div>
        </div>

        {/* Minimal Desktop Scrub Hairline Progress Bar */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 hidden h-px bg-white/[0.06] motion-reduce:hidden lg:block"
          aria-hidden="true"
        >
          <div
            ref={progressFillRef}
            className="h-full w-full origin-left bg-gradient-to-r from-crimson/70 via-crimson to-white/60"
          />
        </div>
      </div>
    </section>
  );
}
