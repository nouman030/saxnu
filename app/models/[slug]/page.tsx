import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { ModelConfigurator } from "@/components/configurator/ModelConfigurator";
import { PRODUCTS, getProductBySlug } from "@/lib/products";

interface ModelPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ModelPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Model Not Found — SAXNU",
    };
  }

  return {
    title: `${product.name} — Configure & Buy | SAXNU`,
    description: `${product.subtitle} Starting at ${product.formattedPrice}.`,
  };
}

export default async function ModelPage({ params }: ModelPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-50 focus-visible:rounded-full focus-visible:border focus-visible:border-white/20 focus-visible:bg-surface focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:text-primary"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main" tabIndex={-1} className="relative min-h-[100dvh] outline-none">
        <ModelConfigurator product={product} allProducts={PRODUCTS} />
      </main>
    </>
  );
}
