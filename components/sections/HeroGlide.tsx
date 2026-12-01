"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { animate, createScope } from "animejs";
import { HeroWordmarkBackdrop } from "@/components/sections/HeroWordmarkBackdrop";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const HERO_TELEMETRY_COMPACT = [
  {
    id: "acoustics",
    label: "ACOUSTICS",
    value: "0 dB",
    endValue: 0,
    suffix: " dB",
    sublabel: "FANLESS IDLE // VAPOR CHAMBER",
  },
  {
    id: "endurance",
    label: "ENDURANCE",
    value: "22H",
    endValue: 22,
    suffix: "H",
    sublabel: "UNPLUGGED // 99.6 WH CELL",
  },
] as const;

export function HeroGlide() {
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const visualStageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const metricRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;

    let unlocked = false;

    const attemptPlay = () => {
      if (!video.paused) {
        unlocked = true;
        return;
      }
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            unlocked = true;
          })
          .catch(() => {
            // Browser blocked programmatic play; handled by user-gesture / readiness retry below
          });
      }
    };

    const handleEnded = () => {
      video.currentTime = 0;
      attemptPlay();
    };

    const handleVisibility = () => {
      if (!document.hidden) {
        attemptPlay();
      }
    };

    const handleFirstGesture = () => {
      if (!unlocked || video.paused) {
        attemptPlay();
      }
    };

    attemptPlay();
    video.addEventListener("loadeddata", attemptPlay);
    video.addEventListener("canplay", attemptPlay);
    video.addEventListener("ended", handleEnded);
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pointerdown", handleFirstGesture, { passive: true });
    window.addEventListener("keydown", handleFirstGesture, { passive: true });

    return () => {
      video.removeEventListener("loadeddata", attemptPlay);
      video.removeEventListener("canplay", attemptPlay);
      video.removeEventListener("ended", handleEnded);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const visualStage = visualStageRef.current;
    if (!section || !visualStage) return;

    let cancelled = false;
    const motionAllowed = window.matchMedia(
      "(prefers-reduced-motion: no-preference)",
    ).matches;

    if (!motionAllowed) {
      return;
    }

    CustomEase.create("saxnu-precision", "M0,0 C0.16,1 0.3,1 1,1");

    const animeScope = createScope({ root: section }).add(() => {
      HERO_TELEMETRY_COMPACT.forEach((item, index) => {
        const el = metricRefs.current[index];
        if (!el || item.endValue === 0) return;

        const counter = { value: 0 };
        animate(counter, {
          value: item.endValue,
          duration: 850,
          delay: 140 + index * 110,
          ease: "out(3)",
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value)}${item.suffix}`;
          },
        });
      });
    });

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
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
                  duration: 0.78,
                  stagger: 0.06,
                  ease: "saxnu-precision",
                });
              },
            });
          })
          .catch(() => {});
      }

      // Desktop scroll scrub: gently scales (1 -> 1.1) and darkens video stage & backdrop into Architecture
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          visualStage,
          { scale: 1, opacity: 1, yPercent: 0 },
          {
            scale: 1.1,
            opacity: 0.1,
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );

        if (backdropRef.current) {
          gsap.fromTo(
            backdropRef.current,
            { scale: 1, opacity: 1 },
            {
              scale: 1.06,
              opacity: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom top",
                scrub: 1,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        if (foregroundRef.current) {
          gsap.to(foregroundRef.current, {
            y: -36,
            opacity: 0.25,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
        }
      });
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
      animeScope.revert();
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="system"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-obsidian"
    >
      {/* Left-to-Right Editorial Contrast Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(90deg, rgba(5,5,7,0.9) 0%, rgba(5,5,7,0.45) 45%, rgba(5,5,7,0.15) 100%)",
        }}
      />

      {/* SAXNU Architectural Reckoner Backdrop Layered Behind Video */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-14 z-[3] flex h-[44svh] items-center justify-center opacity-75 will-change-transform md:inset-0 md:h-full md:pb-[28vh] lg:pb-[30vh]"
      >
        <HeroWordmarkBackdrop />
      </div>

      {/* Full-Bleed Uncut MP4 Boomerang Stage (mix-blend-lighten avoids alpha halo borders) */}
      <div
        ref={visualStageRef}
        className="pointer-events-none absolute inset-0 z-[5] origin-center will-change-transform mix-blend-lighten"
        aria-hidden="true"
      >
        <video
          ref={videoRef}
          src="/videos/hero-loop.mp4"
          poster="/images/hero-cinematic.png"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          tabIndex={-1}
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Bottom Seamless Transition Scrim into Section 2 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to top, #050507 0%, rgba(5,5,7,0.7) 18%, transparent 45%)",
        }}
      />

      {/* Subtle Ambient Film Grain */}
      <div
        className="film-grain pointer-events-none absolute inset-0 z-10"
        aria-hidden="true"
      />

      {/* Foreground Grid Layout */}
      <div
        ref={foregroundRef}
        className="saxnu-frame relative z-20 flex w-full flex-col justify-between gap-8 pb-10 pt-32 sm:pb-12 lg:flex-row lg:items-end lg:pb-14"
      >
        {/* Left Column: Editorial Headline & Primary CTA */}
        <div className="max-w-[540px]">
          <div className="mb-3.5 flex items-center gap-2.5">
            <span className="font-mono text-xs text-crimson" aria-hidden="true">
              +
            </span>
            <span className="type-label text-[#9898A3]">01 / PRECISION</span>
            <span className="h-px w-8 bg-white/15" aria-hidden="true" />
          </div>

          <h1
            ref={headlineRef}
            className="heading-display text-[clamp(2.15rem,4.3vw,4.15rem)] uppercase text-primary"
          >
            PRECISION.
            <br />
            ENGINEERED QUIETLY.
          </h1>

          <p className="body-copy mt-4 max-w-[44ch] text-[15px] leading-relaxed text-[#9898A3] md:text-base">
            Carved from one block of anodized alloy for silent sustained compute and 22 hours unplugged.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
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
            <span className="type-label text-[11px] text-[#9898A3]">
              AIR 13 · PRO 14 · STUDIO 16
            </span>
          </div>
        </div>

        {/* Right Column: Two Compact Dark-Glass Telemetry Cards */}
        <div className="grid w-full grid-cols-2 gap-3 sm:max-w-[420px] sm:gap-4 lg:shrink-0">
          {HERO_TELEMETRY_COMPACT.map((item, index) => (
            <article
              key={item.id}
              className="glass-telemetry-card top-edge-specular flex flex-col justify-between rounded-2xl p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="type-label text-[10px] text-[#9898A3] sm:text-[11px]">
                  {item.label}
                </span>
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-crimson shadow-[0_0_8px_rgba(255,30,39,0.8)]"
                  aria-hidden="true"
                />
              </div>

              <span
                ref={(el) => {
                  metricRefs.current[index] = el;
                }}
                className="type-metric mt-3 block text-2xl text-primary sm:mt-4 sm:text-3xl"
              >
                {item.value}
              </span>

              <span className="type-label mt-2 block text-[9px] text-[#9898A3] sm:text-[10px]">
                {item.sublabel}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
