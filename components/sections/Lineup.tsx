"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Product } from "@/lib/types";
import { formatINR } from "@/lib/pricing";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import products from "@/data/products.json";

gsap.registerPlugin(ScrollTrigger);

const catalog = products as Product[];

interface ProductPanelProps {
  product: Product;
  index: number;
}

function ProductPanel({ product, index }: ProductPanelProps) {
  return (
    <article className="lineup-panel relative flex min-h-[100svh] w-screen shrink-0 flex-col justify-between overflow-hidden px-6 pb-10 pt-40 md:px-16 md:pb-12 md:pt-44 xl:px-28">
      <div className="relative z-10 flex items-start justify-between gap-6">
        <div>
          <p className="type-label text-muted">0{index + 1} / {product.slug.toUpperCase()}</p>
          <h3 className="heading-display mt-4 max-w-[12ch] text-4xl leading-[0.98] text-foreground md:text-6xl">
            {product.name.replace("SAXNU ", "")}
          </h3>
        </div>
        <Tag className="shrink-0 border-border-strong bg-background/40 text-foreground">
          {product.tag}
        </Tag>
      </div>

      <div className="pointer-events-none absolute inset-x-4 top-1/2 h-[38svh] -translate-y-1/2 md:inset-x-20 md:h-[54svh]">
        <Image
          src={product.image}
          alt={`${product.name} laptop product render`}
          fill
          sizes="(min-width: 1024px) 74vw, 92vw"
          className="object-contain"
        />
      </div>

      <div className="relative z-10 flex flex-col gap-6 border-t border-border pt-5 md:flex-row md:items-end md:justify-between">
        <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-4 md:gap-x-10">
          <SpecMini label="Processor" value={product.specs.processor} />
          <SpecMini label="Display" value={product.specs.display} />
          <SpecMini label="Battery" value={product.specs.battery} />
          <SpecMini label="Weight" value={product.specs.weight} />
        </div>
        <div className="flex items-center justify-between gap-6 md:justify-end">
          <p className="type-metric whitespace-nowrap text-2xl text-foreground md:text-3xl">
            {formatINR(product.basePrice)}
          </p>
          <Button href="#specs" variant="ghost" size="sm">
            Explore specs
          </Button>
        </div>
      </div>
    </article>
  );
}

interface SpecMiniProps {
  label: string;
  value: string;
}

function SpecMini({ label, value }: SpecMiniProps) {
  return (
    <div className="min-w-0">
      <span className="type-label block text-muted">{label}</span>
      <span className="mt-1 block text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

export function Lineup() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const stage = sectionRef.current?.querySelector<HTMLElement>(".lineup-stage");
    const track = trackRef.current;
    if (!stage || !track) return;

    const media = gsap.matchMedia();
    const ctx = gsap.context(() => {
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const travel = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -travel(),
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${travel()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      }, stage);
    }, stage);

    return () => {
      media.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section id="lineup" ref={sectionRef} className="overflow-hidden">
      <Container className="py-20 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="type-label text-accent">02 / ARCHITECTURE</p>
            <h2 className="heading-display mt-4 max-w-[14ch] text-4xl leading-[0.98] text-foreground md:text-6xl">
              Three forms.
              <br />
              One standard.
            </h2>
          </div>
          <p className="body-copy max-w-[36ch] text-base leading-6 text-muted md:text-lg">
            From a light daily companion to a full creative studio, each
            machine starts with the same quiet precision.
          </p>
        </div>
      </Container>
      <div className="lineup-stage relative min-h-[100svh] overflow-hidden">
        <div ref={trackRef} className="lineup-track relative z-20 flex flex-col lg:flex-row">
          {catalog.map((product, index) => (
            <ProductPanel key={product.slug} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
