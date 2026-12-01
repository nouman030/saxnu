import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main"
        tabIndex={-1}
        className="saxnu-frame relative z-20 flex min-h-[100dvh] flex-col items-start justify-center py-28 outline-none"
      >
        <span className="type-label text-crimson">404 // NOT FOUND</span>
        <h1 className="wordmark mt-4 text-3xl text-primary sm:text-5xl">
          CHASSIS NOT FOUND
        </h1>
        <p className="body-copy mt-4 max-w-[44ch] text-base text-[#9898A3]">
          The requested machine configuration does not exist in the current SAXNU lineup.
        </p>
        <Link
          href="/#lineup"
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-obsidian transition-colors duration-300 hover:bg-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Lineup</span>
        </Link>
      </main>
    </>
  );
}
