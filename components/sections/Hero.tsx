import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MetricCard } from "@/components/ui/MetricCard";

const BATTERY_SPARK = "0,20 14,19 28,19 42,17 56,17 70,14 84,14 100,10";
const CPU_SPARK = "0,20 14,18 28,18 42,15 56,16 70,12 84,10 100,8";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <Image
        src="/images/hero-backdrop.webp"
        alt=""
        width={2752}
        height={1536}
        priority
        sizes="100vw"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-25 mix-blend-screen"
      />
      <div className="absolute inset-0 z-[1] bg-background/70" aria-hidden="true" />
      <Container className="relative z-20 grid min-h-[760px] items-center gap-10 pb-20 pt-32 md:grid-cols-12 md:py-36">
        <div className="relative z-30 md:col-span-6">
          <p className="type-label mb-6 text-accent">SAXNU / PRO 14</p>
          <h1 className="heading-display max-w-[680px] bg-gradient-to-r from-white to-[#9b9b9b] bg-clip-text text-5xl leading-[0.98] text-transparent sm:text-6xl md:text-7xl">
            Precision,
            <br />
            engineered quietly.
          </h1>
          <p className="body-copy mt-6 max-w-[52ch] text-lg leading-7 text-muted md:text-xl">
            Three laptops built for the way you work. Quiet under load, fast
            when it matters, and built to last.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#lineup">Explore Pro 14</Button>
            <Button href="#lineup" variant="ghost">
              View all lineup
            </Button>
          </div>
        </div>

        <div className="relative min-w-0 md:col-span-6">
          <Image
            src="/images/hero-laptop.png"
            alt="SAXNU Pro 14 flagship laptop in a three quarter view"
            width={2752}
            height={1536}
            priority
            sizes="(min-width: 768px) 56vw, 100vw"
            className="relative z-20 mx-auto h-auto w-full max-w-[760px] object-contain"
          />
          <div className="relative z-30 mt-3 flex flex-wrap justify-center gap-3 md:absolute md:bottom-4 md:left-0 md:mt-0 md:justify-start">
            <MetricCard label="BATTERY" value="20H" sparklinePoints={BATTERY_SPARK} />
            <MetricCard label="PROCESSOR" value="16-CORE" sparklinePoints={CPU_SPARK} />
          </div>
        </div>
      </Container>
      <div className="pointer-events-none absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-3 md:flex" aria-hidden="true">
        <span className="h-px w-8 bg-accent/70" />
        <span className="type-label text-muted">Scroll to explore</span>
        <span className="h-px w-8 bg-accent/70" />
      </div>
    </section>
  );
}
