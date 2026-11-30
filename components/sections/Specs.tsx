import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import products from "@/data/products.json";
import type { Product } from "@/lib/types";

const catalog = products as Product[];
const rows = [
  { label: "Processor", key: "processor" },
  { label: "Display", key: "display" },
  { label: "Battery", key: "battery" },
  { label: "Weight", key: "weight" },
] as const;

export function Specs() {
  return (
    <section id="specs" className="scroll-mt-24 py-24 md:py-32">
      <Container>
        <Reveal>
          <SectionHeader
            index="05"
            label="SPECIFICATIONS"
            title="Choose your scale."
            description="Three distinct machines. One exacting standard of engineering."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <caption className="sr-only">SAXNU Air 13, Pro 14 and Studio 16 specifications</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-40 border-b border-border pb-4" />
                  {catalog.map((product, index) => (
                    <th
                      key={product.slug}
                      scope="col"
                      className={`border-b border-border px-4 pb-4 align-bottom ${index === 1 ? "bg-surface/70" : ""}`}
                    >
                      <span className="type-label block text-accent">0{index + 1} / {product.slug.toUpperCase()}</span>
                      <span className="heading-display mt-2 block text-2xl text-foreground md:text-3xl">
                        {product.name.replace("SAXNU ", "")}
                      </span>
                      <span className="type-metric mt-3 block text-lg text-muted">
                        {formatPrice(product.basePrice)}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.key}>
                    <th scope="row" className="type-label border-b border-border py-5 pr-4 text-muted">
                      {row.label}
                    </th>
                    {catalog.map((product, index) => (
                      <td
                        key={product.slug}
                        className={`border-b border-border px-4 py-5 text-base text-foreground ${index === 1 ? "bg-surface/70" : ""}`}
                      >
                        {product.specs[row.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          <Reveal>
            <article className="relative min-h-[280px] overflow-hidden rounded-card border border-border bg-surface">
              <Image
                src="/images/side-profile.webp"
                alt="SAXNU laptop shown in a thin side profile"
                fill
                sizes="(min-width: 768px) 46vw, 90vw"
                className="object-cover mix-blend-lighten"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" aria-hidden="true" />
              <p className="type-label absolute bottom-6 left-6 text-foreground">01 / Precision form</p>
            </article>
          </Reveal>
          <Reveal delay={0.08}>
            <article className="relative min-h-[280px] overflow-hidden rounded-card border border-border bg-surface">
              <Image
                src="/images/chip-matrix.webp"
                alt="SAXNU 16-Core Matrix engine at the centre of the laptop architecture"
                fill
                sizes="(min-width: 768px) 46vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" aria-hidden="true" />
              <p className="type-label absolute bottom-6 left-6 text-foreground">02 / Matrix architecture</p>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}
