import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Crosshair } from "@/components/ui/Crosshair";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

const details = [
  { index: "01", label: "One piece of anodized aluminium", position: "left-5 top-6 md:left-10 md:top-10" },
  { index: "02", label: "Low travel precision keys", position: "right-5 top-1/2 md:right-10" },
  { index: "03", label: "Quiet thermal architecture", position: "bottom-6 left-5 md:bottom-10 md:left-10" },
] as const;

export function Design() {
  return (
    <section id="design" className="scroll-mt-24 py-24 md:py-32">
      <Container>
        <Reveal>
          <SectionHeader
            index="04"
            label="MATERIAL STUDY"
            title="Made to disappear into the work."
            description="Anodized aluminium, measured key travel, and a thermal design made to stay quiet under load."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative mt-12 grid min-h-[540px] overflow-hidden rounded-card border border-border bg-surface md:grid-cols-12">
            <div className="relative min-h-[300px] md:col-span-7 md:min-h-[540px]">
              <Image
                src="/images/keyboard-deck.webp"
                alt="Top down view of the SAXNU anodized aluminium keyboard deck"
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover mix-blend-lighten"
              />
            </div>
            <div className="relative flex flex-col justify-between gap-10 p-6 md:col-span-5 md:p-10">
              <div>
                <p className="type-label text-accent">MATERIAL / 04</p>
                <h3 className="heading-display mt-4 text-3xl text-foreground md:text-4xl">Quiet by design.</h3>
              </div>
              <div className="space-y-5">
                {details.map((item) => (
                  <div key={item.index} className="flex gap-4 border-t border-border pt-4">
                    <Crosshair className="mt-0.5 shrink-0 text-accent" />
                    <div>
                      <span className="type-label text-muted">{item.index} / DETAIL</span>
                      <p className="mt-2 text-base text-foreground">{item.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
              <span className="absolute left-1/4 top-1/4 h-20 w-px bg-border-strong" />
              <span className="absolute left-1/4 top-[calc(25%+5rem)] h-px w-20 bg-border-strong" />
              <span className="absolute left-1/4 top-[calc(25%+5rem)] -translate-x-1/2 -translate-y-1/2 text-accent">+</span>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
