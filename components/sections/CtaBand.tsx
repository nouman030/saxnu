import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="cta-spotlight absolute inset-0" aria-hidden="true" />
      <Reveal className="relative">
        <Container className="flex flex-col items-center gap-8 text-center">
          <p className="type-label text-accent">SAXNU / SYSTEM</p>
          <h2 className="heading-display text-4xl leading-none text-foreground md:text-7xl">
            Build your SAXNU.
          </h2>
          <Button href="#lineup">Shop Pro 14</Button>
        </Container>
      </Reveal>
    </section>
  );
}
