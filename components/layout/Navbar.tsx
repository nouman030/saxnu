"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SaxnuMark } from "@/components/brand/SaxnuMark";

const NAV_LINKS = [
  { id: "system", label: "System", hash: "#system" },
  { id: "architecture", label: "Architecture", hash: "#architecture" },
  { id: "lineup", label: "Lineup", hash: "#lineup" },
  { id: "compare", label: "Compare", hash: "#compare" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isModelPage = pathname.startsWith("/models/");
  const menuId = useId();
  const popoverRef = useRef<HTMLUListElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(
    isHome ? "system" : "lineup",
  );

  useEffect(() => {
    if (!isHome) return;

    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id),
    ).filter((node): node is HTMLElement => node !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: 0,
      },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    const popoverEl = popoverRef.current;
    if (!popoverEl) return;

    const handleToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setMenuOpen(toggleEvent.newState === "open");
    };

    popoverEl.addEventListener("toggle", handleToggle);
    return () => popoverEl.removeEventListener("toggle", handleToggle);
  }, []);

  const closeMobileMenu = () => {
    const popoverEl = popoverRef.current;
    if (!popoverEl) return;
    if (typeof popoverEl.hidePopover === "function") {
      try {
        popoverEl.hidePopover();
      } catch {
        // Already closed
      }
    }
    setMenuOpen(false);
  };

  const resolveHref = (hash: string) => (isHome ? hash : `/${hash}`);
  const configureHref = isModelPage ? "#configurator-panel" : "/models/pro-14";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 md:top-6">
      <div className="saxnu-frame flex items-center justify-between gap-3">
        {/* Left Floating Glass Pill */}
        <nav
          aria-label="Primary"
          className="glass-pill pointer-events-auto relative flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-4 pr-1.5 backdrop-blur-md md:gap-2 md:pl-5 md:pr-2"
        >
          <Link
            href={isHome ? "#system" : "/"}
            className="wordmark inline-flex min-h-[38px] items-center gap-2 px-1 text-[13px] text-primary transition-opacity duration-300 hover:opacity-80 md:mr-2 md:text-sm"
          >
            <SaxnuMark className="h-[18px] w-[18px] shrink-0" />
            <span>SAXNU</span>
          </Link>

          <span
            className="hidden h-4 w-px bg-white/10 md:block"
            aria-hidden="true"
          />

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-0.5 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = isHome && activeSection === link.id;
              return (
                <li key={link.id}>
                  <Link
                    href={resolveHref(link.hash)}
                    aria-current={isActive ? "location" : undefined}
                    className={`inline-flex min-h-[38px] items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium tracking-tight transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "bg-white/[0.07] text-primary"
                        : "text-[#9898A3] hover:bg-white/[0.04] hover:text-primary"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full transition-opacity duration-300 ${
                        isActive
                          ? "bg-crimson opacity-100 shadow-[0_0_8px_rgba(255,30,39,0.85)]"
                          : "bg-white/25 opacity-0"
                      }`}
                    />
                    <span>{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu Trigger + Native Popover */}
          <button
            type="button"
            popoverTarget={menuId}
            popoverTargetAction="toggle"
            aria-controls={menuId}
            aria-expanded={menuOpen}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[#9898A3] transition-colors duration-300 hover:bg-white/[0.06] hover:text-primary md:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <ul
            ref={popoverRef}
            id={menuId}
            popover="auto"
            className="nav-popover-menu fixed z-50 flex-col gap-1 rounded-2xl border border-white/12 bg-[#0A0A0E]/95 p-2 shadow-[0_24px_64px_rgba(0,0,0,0.75)] backdrop-blur-xl md:hidden"
          >
            {NAV_LINKS.map((link, index) => {
              const isActive = isHome && activeSection === link.id;
              return (
                <li key={link.id}>
                  <Link
                    href={resolveHref(link.hash)}
                    aria-current={isActive ? "location" : undefined}
                    onClick={closeMobileMenu}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-300 ${
                      isActive
                        ? "bg-white/[0.08] text-primary"
                        : "text-[#9898A3] hover:bg-white/[0.04] hover:text-primary"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="type-label text-[11px] text-[#9898A3]">
                      0{index + 1}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Floating Glass Pill CTA */}
        <div className="glass-pill pointer-events-auto rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-md">
          <Link
            href={configureHref}
            aria-current={isModelPage ? "page" : undefined}
            className="cta-sheen group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-4 py-2 text-[13px] font-semibold tracking-tight text-obsidian transition-[background-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white hover:shadow-[0_0_24px_rgba(255,30,39,0.28)] active:scale-[0.98] md:min-h-[38px] md:px-5"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-crimson transition-transform duration-300 group-hover:scale-125"
              aria-hidden="true"
            />
            <span>Configure</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-obsidian/80 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
