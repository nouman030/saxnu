import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Crosshair } from "@/components/ui/Crosshair";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

const metrics = [
  { value: "20H", label: "Battery, mixed use" },
  { value: "16-CORE", label: "Matrix processor" },
  { value: "120HZ", label: "Adaptive OLED" },
] as const;

export function Performance() {
  return (
    <section id="performance" className="scroll-mt-24 py-24 md:py-32">
      <Container>
        <Reveal>
          <SectionHeader
            index="03"
            label="PRECISION"
            title="Power without the noise."
            description="A custom Matrix engine balances sustained performance with all day mobility."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative mt-12 grid gap-px overflow-hidden border-y border-border bg-border md:grid-cols-3">
            {metrics.map((metric, index) => (
              <div key={metric.value} className="relative min-h-52 bg-background p-6 md:min-h-64 md:p-8">
                <span className="type-label text-muted">0{index + 1} / TELEMETRY</span>
                <p className="type-metric mt-10 whitespace-nowrap text-[clamp(2.5rem,6vw,5.25rem)] text-foreground">
                  {metric.value}
                </p>
                <p className="type-label mt-4 text-muted">{metric.label}</p>
                {index < 2 ? <Crosshair className="absolute -right-1.5 -top-1.5 z-10 text-accent" /> : null}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative mt-8 min-h-[300px] overflow-hidden rounded-card border border-border bg-surface md:min-h-[460px]">
            <Image
              src="/images/chip-matrix.webp"
              alt="Macro render of the 16-Core Matrix Engine and its surrounding architecture"
              fill
              sizes="(min-width: 768px) 90vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" aria-hidden="true" />
            <div className="absolute bottom-6 left-6 max-w-md md:bottom-10 md:left-10">
              <p className="type-label text-accent">MATRIX / 16</p>
              <h3 className="heading-display mt-3 text-3xl text-foreground md:text-5xl">Compute, composed.</h3>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
