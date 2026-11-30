import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { HeroGlide } from "@/components/sections/HeroGlide";
import { CraftBento } from "@/components/sections/CraftBento";
import { HorizontalLineup } from "@/components/sections/HorizontalLineup";
import { CompareMatrix } from "@/components/sections/CompareMatrix";
import { FooterSpotlight } from "@/components/sections/FooterSpotlight";

export const metadata: Metadata = {
  title: "SAXNU — Precision. Engineered Quietly.",
  description:
    "Precision-engineered obsidian workstations built from a single block of anodized alloy. Zero thermal compromise, 22 hours unplugged.",
};

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-50 focus-visible:rounded-full focus-visible:border focus-visible:border-white/20 focus-visible:bg-surface focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:text-primary"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main" tabIndex={-1} className="relative outline-none">
        {/* Beat 1: Hero-to-Specs Continuous Glide */}
        <HeroGlide />

        {/* Beat 2: Architecture & Unibody Craft */}
        <CraftBento />

        {/* Beat 3: Pinned Horizontal Lineup */}
        <HorizontalLineup />

        {/* Beat 4: Dark Obsidian Comparison Matrix */}
        <CompareMatrix />

        {/* Beat 5: Final Spotlight CTA & Massive Watermark Footer */}
        <FooterSpotlight />
      </main>
    </>
  );
}
