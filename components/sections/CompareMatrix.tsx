import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS, type SaxnuProduct } from "@/lib/products";

interface CompareRow {
  id: string;
  label: string;
  getValue: (product: SaxnuProduct) => string;
  isMonospace?: boolean;
}

const COMPARE_ROWS: CompareRow[] = [
  {
    id: "chip",
    label: "Chip",
    getValue: (p) => p.specs.processor,
  },
  {
    id: "battery",
    label: "Battery",
    getValue: (p) => p.specs.battery,
    isMonospace: true,
  },
  {
    id: "display",
    label: "Display",
    getValue: (p) => p.specs.display,
  },
  {
    id: "weight",
    label: "Weight",
    getValue: (p) => p.specs.weight,
    isMonospace: true,
  },
  {
    id: "ports",
    label: "Ports",
    getValue: (p) => p.telemetry.ports,
  },
  {
    id: "price",
    label: "Price (₹)",
    getValue: (p) => p.formattedPrice,
    isMonospace: true,
  },
];

export function CompareMatrix() {
  return (
    <section
      id="compare"
      className="relative z-20 w-full scroll-mt-24 overflow-visible border-t border-white/[0.06] py-24 md:py-32"
    >
      <div className="saxnu-frame overflow-visible">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 overflow-visible lg:flex-row lg:items-end">
          <div className="max-w-[660px] overflow-visible pl-6 md:pl-10">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-crimson" aria-hidden="true">
                +
              </span>
              <span className="type-label text-[#9898A3]">
                05 / COMPARE THE LINEUP
              </span>
            </div>
            <h2 className="heading-display mt-4 text-[clamp(2.25rem,5vw,4.5rem)] uppercase text-primary">
              SPEC FOR SPEC.
            </h2>
          </div>
          <p className="body-copy max-w-[42ch] text-[15px] leading-relaxed text-[#9898A3] md:text-base">
            Three distinct thermal envelopes sharing the same single-billet obsidian architecture.
          </p>
        </div>

        {/* Strict Dark Obsidian Matrix Table */}
        <div
          tabIndex={0}
          role="region"
          aria-labelledby="compare-table-caption"
          className="compare-table-region mt-12 overflow-x-auto rounded-2xl border border-white/[0.08] bg-surface/65 backdrop-blur-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <table className="compare-table w-full border-collapse text-left">
            <caption id="compare-table-caption" className="sr-only">
              Comparison of SAXNU Air 13, SAXNU Pro 14, and SAXNU Studio 16 across chip, battery, display, weight, ports, and INR starting price.
            </caption>

            <thead>
              <tr className="border-b border-white/[0.08]">
                <th
                  scope="col"
                  className="w-[18%] border-r border-white/[0.08] px-5 py-6 align-bottom"
                >
                  <span className="type-label text-[11px] text-[#9898A3]">
                    SYSTEM SPEC
                  </span>
                </th>

                {PRODUCTS.map((product) => {
                  const shortName = product.name.replace("SAXNU ", "");
                  const isFlagship = Boolean(product.flagship);

                  return (
                    <th
                      key={product.slug}
                      scope="col"
                      className={`relative border-r border-white/[0.08] px-6 py-6 align-bottom last:border-r-0 ${
                        isFlagship ? "bg-white/[0.03]" : ""
                      }`}
                    >
                      {isFlagship ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[2px] bg-crimson shadow-[0_0_14px_rgba(255,30,39,0.75)]"
                        />
                      ) : null}

                      <div className="flex items-center justify-between gap-2">
                        <span className="type-label text-[10px] text-[#9898A3]">
                          {product.tag}
                        </span>
                        {isFlagship ? (
                          <span className="type-label inline-flex items-center gap-1.5 rounded-full border border-crimson/45 bg-crimson/[0.12] px-2.5 py-0.5 text-[10px] text-primary">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-crimson"
                              aria-hidden="true"
                            />
                            FLAGSHIP
                          </span>
                        ) : null}
                      </div>

                      <span className="wordmark mt-3 block text-lg tracking-[0.08em] text-primary md:text-xl">
                        {shortName}
                      </span>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-white/[0.08] last:border-b-0"
                >
                  <th
                    scope="row"
                    className="type-label border-r border-white/[0.08] px-5 py-4 text-[11px] text-[#9898A3]"
                  >
                    {row.label}
                  </th>

                  {PRODUCTS.map((product) => {
                    const isFlagship = Boolean(product.flagship);
                    const value = row.getValue(product);
                    return (
                      <td
                        key={`${row.id}-${product.slug}`}
                        data-model-label={product.name.replace("SAXNU ", "")}
                        className={`border-r border-white/[0.08] px-6 py-4 text-sm text-primary last:border-r-0 ${
                          isFlagship ? "bg-white/[0.03]" : ""
                        } ${row.isMonospace ? "font-mono font-medium tabular-nums" : "font-medium"}`}
                      >
                        {value}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr className="border-t border-white/[0.08]">
                <th
                  scope="row"
                  className="type-label border-r border-white/[0.08] px-5 py-6 text-[11px] text-[#9898A3]"
                >
                  BUILD
                </th>

                {PRODUCTS.map((product) => {
                  const isFlagship = Boolean(product.flagship);
                  return (
                    <td
                      key={`cta-${product.slug}`}
                      className={`border-r border-white/[0.08] px-6 py-6 last:border-r-0 ${
                        isFlagship ? "bg-white/[0.03]" : ""
                      }`}
                    >
                      <div className="compare-tfoot-model mb-3 items-center justify-between gap-2">
                        <span className="wordmark text-sm tracking-[0.08em] text-primary">
                          {product.name.replace("SAXNU ", "")}
                        </span>
                        <span className="type-metric text-sm text-primary">
                          {product.formattedPrice}
                        </span>
                      </div>
                      <Link
                        href={`/models/${product.slug}`}
                        className={`cta-sheen group inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-tight transition-[background-color,transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
                          isFlagship
                            ? "border border-crimson/55 bg-primary text-obsidian hover:bg-white hover:shadow-[0_0_24px_rgba(255,30,39,0.3)]"
                            : "border border-white/15 bg-white/[0.04] text-primary hover:border-white/30 hover:bg-white/[0.09]"
                        }`}
                      >
                        <span>Configure Model</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </td>
                  );
                })}
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}
