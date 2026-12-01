"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS, type SaxnuProduct } from "@/lib/products";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const LINEUP_MILESTONES = [
  { slug: "air-13", code: "01", label: "AIR 13" },
  { slug: "pro-14", code: "02", label: "PRO 14" },
  { slug: "studio-16", code: "03", label: "STUDIO 16" },
] as const;

const LINEUP_SCALE_CLASSES: Record<string, string> = {
  "air-13": "scale-[0.88]",
  "pro-14": "scale-[0.96]",
  "studio-16": "scale-[1.06]",
};

function LineupPanel({
  product,
  index,
}: {
  product: SaxnuProduct;
  index: number;
}) {
  const shortTitle = product.name.replace("SAXNU ", "").toUpperCase();
  const panelCode = `0${index + 1}`;
  const scaleClass = LINEUP_SCALE_CLASSES[product.slug] ?? "scale-[0.96]";

  return (
    <article
      data-lineup-panel
      className="lineup-panel relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#07070A]/80 p-5 backdrop-blur-sm"
    >
      <div className="lineup-panel-inner flex flex-1 flex-col justify-between">
        {/* Top Row: Model Index, Title & Flagship Indicator */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-crimson" aria-hidden="true">
                +
              </span>
              <span className="type-label text-[11px] text-[#9898A3]">
                {panelCode} / {product.tag}
              </span>
            </div>
            <h3 className="wordmark mt-3 text-[clamp(1.6rem,3.4vw,3.35rem)] leading-none tracking-[0.06em] text-primary">
              {shortTitle}
            </h3>
            <p className="body-copy mt-2.5 max-w-[42ch] text-sm text-[#9898A3] md:text-[15px]">
              {product.subtitle}
            </p>
          </div>

          {product.flagship ? (
            <div className="top-edge-specular inline-flex items-center gap-2 rounded-full border border-crimson/40 bg-crimson/[0.1] px-3.5 py-1.5 backdrop-blur-md">
              <span
                className="h-1.5 w-1.5 rounded-full bg-crimson shadow-[0_0_8px_rgba(255,30,39,0.9)]"
                aria-hidden="true"
              />
              <span className="type-label text-[11px] text-primary">
                FLAGSHIP // RECOMMENDED
              </span>
            </div>
          ) : (
            <span className="type-label rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-[#9898A3]">
              SERIES {panelCode}
            </span>
          )}
        </div>

        {/* Centerpiece Hardware Render (Scaled proportionally for 13", 14", 16") */}
        <div className="relative my-6 flex flex-1 items-center justify-center lg:my-2">
          <div
            aria-hidden="true"
            className="glow-crimson-core pointer-events-none absolute h-[58%] w-[55%] opacity-55 blur-3xl"
          />
          <div
            className={`relative flex w-full max-w-[740px] items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${scaleClass}`}
          >
            <Image
              src="/images/front-studio.webp"
              alt={`${product.name} front studio hardware render`}
              width={2752}
              height={1536}
              sizes="(min-width: 1024px) 62vw, 92vw"
              className="mask-radial-obsidian h-auto max-h-[32svh] w-full select-none object-contain mix-blend-lighten lg:max-h-[41svh]"
            />
          </div>
        </div>

        {/* Bottom Spec Pills + INR Pricing + Configure & Buy CTA */}
        <div className="flex flex-col justify-between gap-5 border-t border-white/[0.08] pt-4 lg:flex-row lg:items-end">
          <div className="flex flex-wrap gap-2">
            {product.highlights.map((spec) => (
              <span
                key={spec}
                className="type-label rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-primary/90"
              >
                {spec}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5 lg:justify-end">
            <div className="text-left lg:text-right">
              <span className="type-label block text-[10px] text-[#9898A3]">
                STARTING AT
              </span>
              <span className="type-metric mt-1 block text-2xl text-primary sm:text-3xl">
                {product.formattedPrice}
              </span>
            </div>

            <Link
              href={`/models/${product.slug}`}
              className={`cta-sheen group inline-flex min-h-[44px] items-center gap-2.5 rounded-full px-6 py-2.5 text-sm font-semibold tracking-tight transition-[background-color,transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
                product.flagship
                  ? "border border-crimson/60 bg-primary text-obsidian hover:bg-white hover:shadow-[0_0_28px_rgba(255,30,39,0.38)]"
                  : "border border-white/15 bg-white/[0.06] text-primary hover:border-white/30 hover:bg-white/[0.12]"
              }`}
            >
              <span>Configure &amp; Buy</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function HorizontalLineup() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useIsomorphicLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let cancelled = false;
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const panels = gsap.utils.toArray<HTMLElement>(
            "[data-lineup-panel]",
            stage,
          );
          if (panels.length === 0) return;

          if (progressBarRef.current) {
            gsap.set(progressBarRef.current, { scaleX: 0 });
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: () => `+=${Math.round(window.innerWidth * 2)}`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const idx = Math.min(
                  panels.length - 1,
                  Math.max(0, Math.round(self.progress * (panels.length - 1))),
                );
                setActiveIndex(idx);
              },
            },
          });

          scrollTriggerRef.current = tl.scrollTrigger ?? null;

          tl.to(
            panels,
            {
              xPercent: -100 * (panels.length - 1),
              ease: "none",
              duration: 1,
            },
            0,
          );

          if (bgRef.current) {
            tl.to(
              bgRef.current,
              {
                xPercent: -14,
                ease: "none",
                duration: 1,
              },
              0,
            );
          }

          if (progressBarRef.current) {
            tl.to(
              progressBarRef.current,
              {
                scaleX: 1,
                ease: "none",
                duration: 1,
              },
              0,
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
      scrollTriggerRef.current = null;
      mm.revert();
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  const jumpToPanel = (index: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const progress = index / (PRODUCTS.length - 1);
    const targetScroll = st.start + (st.end - st.start) * progress;
    window.dispatchEvent(
      new CustomEvent("saxnu:scrollto", { detail: { top: targetScroll } }),
    );
  };

  return (
    <section
      id="lineup"
      ref={sectionRef}
      className="relative w-full overflow-x-clip border-t border-white/[0.06]"
    >
      <div
        ref={stageRef}
        className="lineup-pinned-stage relative w-full py-16"
      >
        {/* Atmospheric 3-Zone Crimson Laser Stage Backdrop */}
        <div
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <div
            ref={bgRef}
            className="relative h-full w-full will-change-transform lg:w-[122vw]"
          >
            <Image
              src="/images/lineup-stage.webp"
              alt=""
              fill
              sizes="125vw"
              className="object-cover opacity-55 mix-blend-lighten"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/20 to-obsidian" />
        </div>

        {/* Section Index Header */}
        <div className="saxnu-frame lineup-section-header relative z-30 mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs text-crimson" aria-hidden="true">
              +
            </span>
            <h2 className="type-label text-[#9898A3]">04 / THE LINEUP</h2>
          </div>
          <span className="type-label hidden text-[11px] text-[#9898A3] sm:inline">
            SELECT CHASSIS · CNC AL-7075
          </span>
        </div>

        {/* 3-Panel Track */}
        <div className="saxnu-frame lineup-track-wrap relative z-20">
          <div className="lineup-track flex flex-col gap-6">
            {PRODUCTS.map((product, index) => (
              <LineupPanel
                key={product.slug}
                product={product}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Persistent Bottom Real-Time Progress Bar (Desktop Motion Only) */}
        <div className="lineup-progress-dock pointer-events-none absolute inset-x-0 bottom-5 z-30 hidden">
          <div className="saxnu-frame">
            <div className="glass-pill pointer-events-auto rounded-2xl border border-white/10 bg-[#0A0A0E]/80 px-5 py-3 backdrop-blur-xl">
              <div className="relative h-px w-full bg-white/10">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-gradient-to-r from-crimson via-crimson to-white/70"
                />
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-4">
                {LINEUP_MILESTONES.map((item, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => jumpToPanel(index)}
                      className={`flex min-h-[28px] items-center gap-2 transition-colors duration-300 ${
                        isActive
                          ? "text-primary"
                          : "text-[#9898A3] hover:text-primary"
                      } ${index === 1 ? "justify-center" : index === 2 ? "justify-end" : "justify-start"}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                          isActive
                            ? "bg-crimson shadow-[0_0_8px_rgba(255,30,39,0.9)]"
                            : "bg-white/20"
                        }`}
                      />
                      <span className="type-label text-[11px]">
                        {item.code} {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
