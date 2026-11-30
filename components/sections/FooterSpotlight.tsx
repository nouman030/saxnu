import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const FOOTER_COLUMNS = [
  {
    title: "Models",
    links: [
      { label: "SAXNU Air 13", href: "/models/air-13" },
      { label: "SAXNU Pro 14", href: "/models/pro-14" },
      { label: "SAXNU Studio 16", href: "/models/studio-16" },
      { label: "Compare Specs", href: "/#compare" },
    ],
  },
  {
    title: "Engineering",
    links: [
      { label: "System Overview", href: "/#system" },
      { label: "Thermal Architecture", href: "/#architecture" },
      { label: "Unibody Craft", href: "/#unibody-craft" },
      { label: "The Lineup", href: "/#lineup" },
    ],
  },
  {
    title: "Support (India)",
    items: [
      "Bengaluru Engineering Desk",
      "48h Express Pan-India Dispatch",
      "3-Year On-Site Hardware Care",
      "support@saxnu.example",
    ],
  },
  {
    title: "Legal & Terms",
    items: [
      "14-Day Risk-Free Trial",
      "GST-Compliant Business Billing",
      "Hardware Warranty Policy",
      "Concept Hardware Showcase",
    ],
  },
] as const;

export function FooterSpotlight() {
  return (
    <div className="relative z-20 w-full border-t border-white/[0.06]">
      {/* Final Spotlight CTA Band */}
      <section
        id="configure"
        className="relative scroll-mt-24 overflow-hidden py-28 md:py-36"
      >
        <div
          aria-hidden="true"
          className="glow-crimson-radial pointer-events-none absolute inset-0 opacity-95"
        />
        <div
          aria-hidden="true"
          className="glow-crimson-core pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-55 blur-3xl"
        />

        <div className="saxnu-frame relative z-10 flex flex-col items-center text-center">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs text-crimson" aria-hidden="true">
              +
            </span>
            <span className="type-label text-secondary">06 / ENTER SAXNU</span>
          </div>

          <h2 className="heading-display mt-5 max-w-[14ch] text-[clamp(2.5rem,6vw,5.5rem)] uppercase text-primary">
            BUILD YOUR SAXNU.
          </h2>

          <p className="body-copy mt-5 max-w-[54ch] text-sm leading-relaxed text-secondary sm:text-base">
            3-year hardware warranty · 14-day risk-free trial · Ships within 48 hours across India.
          </p>

          <div className="mt-9">
            <Link
              href="/models/pro-14"
              className="cta-sheen group inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-crimson/55 bg-primary px-8 py-3.5 text-sm font-semibold tracking-tight text-obsidian transition-[background-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white hover:shadow-[0_0_32px_rgba(255,30,39,0.4)] active:scale-[0.98]"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-crimson"
                aria-hidden="true"
              />
              <span>Configure Yours</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Structured Full-Bleed Footer + Edge-to-Edge SAXNU Watermark */}
      <footer className="border-t border-white/[0.08] bg-obsidian/90 pt-16">
        <div className="saxnu-frame">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="type-label text-[11px] text-primary">
                  {column.title}
                </h3>
                {"links" in column ? (
                  <ul className="mt-4 space-y-2.5">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="inline-flex min-h-[32px] items-center text-sm text-secondary transition-colors duration-300 hover:text-primary"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="mt-4 space-y-2.5">
                    {column.items.map((item) => (
                      <li key={item} className="text-sm text-secondary">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/[0.08] py-6 sm:flex-row sm:items-center">
            <p className="type-label text-[11px] text-secondary">
              © 2026 SAXNU · PRECISION COMPUTE SYSTEMS
            </p>
            <p className="type-label text-[11px] text-secondary/80">
              INDIRANAGAR, BENGALURU · ALL PRICES IN INR INCL. GST
            </p>
          </div>
        </div>

        {/* Massive Edge-to-Edge Geometric SAXNU Watermark */}
        <div
          aria-hidden="true"
          className="mt-4 w-full overflow-hidden border-t border-white/[0.04] pt-4 pb-2 select-none"
        >
          <p className="wordmark mx-auto w-full text-center text-[clamp(3.6rem,17.2vw,16.5rem)] leading-[0.82] tracking-[0.06em] text-white/[0.055]">
            SAXNU
          </p>
        </div>
      </footer>
    </div>
  );
}
