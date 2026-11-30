"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    let rafCallback: ((time: number) => void) | null = null;
    let cancelled = false;

    const handleScrollTriggerUpdate = () => {
      ScrollTrigger.update();
    };

    const safeRefresh = () => {
      if (cancelled) return;
      requestAnimationFrame(() => {
        if (!cancelled) {
          ScrollTrigger.refresh();
        }
      });
    };

    const startLenis = () => {
      if (lenisRef.current || reducedMotionQuery.matches) return;

      const instance = new Lenis({
        lerp: 0.08,
        smoothWheel: true,
        autoRaf: false,
        syncTouch: false,
      });

      lenisRef.current = instance;
      instance.on("scroll", handleScrollTriggerUpdate);

      rafCallback = (time: number) => {
        lenisRef.current?.raf(time * 1000);
      };

      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
      safeRefresh();
    };

    const stopLenis = () => {
      const instance = lenisRef.current;
      if (!instance) return;
      instance.off("scroll", handleScrollTriggerUpdate);
      if (rafCallback) {
        gsap.ticker.remove(rafCallback);
        rafCallback = null;
      }
      instance.destroy();
      lenisRef.current = null;
      safeRefresh();
    };

    const handleMotionPreferenceChange = () => {
      if (reducedMotionQuery.matches) {
        stopLenis();
      } else {
        startLenis();
      }
    };

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;

      let hash: string | null = null;
      if (rawHref.startsWith("#") && rawHref.length > 1) {
        hash = rawHref;
      } else if (
        rawHref.startsWith("/#") &&
        rawHref.length > 2 &&
        window.location.pathname === "/"
      ) {
        hash = rawHref.slice(1);
      }
      if (!hash) return;

      const destination = document.querySelector<HTMLElement>(hash);
      if (!destination) return;

      event.preventDefault();
      window.history.pushState(null, "", hash);

      if (lenisRef.current && !reducedMotionQuery.matches) {
        if (hash === "#system") {
          lenisRef.current.scrollTo(0, { duration: 1.05 });
        } else {
          lenisRef.current.scrollTo(destination, {
            offset: 0,
            duration: 1.05,
          });
        }
      } else {
        destination.scrollIntoView({ behavior: "auto" });
      }
    };

    const handleCustomScroll = (event: Event) => {
      const customEvent = event as CustomEvent<{ top: number }>;
      const top = customEvent.detail?.top;
      if (typeof top !== "number") return;
      if (lenisRef.current && !reducedMotionQuery.matches) {
        lenisRef.current.scrollTo(top, { duration: 1.0 });
      } else {
        window.scrollTo({ top, behavior: "auto" });
      }
    };

    const handleWindowLoad = () => safeRefresh();

    startLenis();
    document.fonts?.ready?.then(safeRefresh).catch(() => {});
    window.addEventListener("load", handleWindowLoad);
    reducedMotionQuery.addEventListener("change", handleMotionPreferenceChange);
    document.addEventListener("click", handleAnchorClick);
    window.addEventListener("saxnu:scrollto", handleCustomScroll);

    return () => {
      cancelled = true;
      window.removeEventListener("load", handleWindowLoad);
      reducedMotionQuery.removeEventListener(
        "change",
        handleMotionPreferenceChange,
      );
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("saxnu:scrollto", handleCustomScroll);
      stopLenis();
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    const rafId = requestAnimationFrame(() => {
      if (hash) {
        const target = document.querySelector<HTMLElement>(hash);
        if (target && lenisRef.current) {
          lenisRef.current.scrollTo(target, {
            offset: hash === "#lineup" ? 0 : -24,
            immediate: true,
          });
        }
      } else if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      }
      ScrollTrigger.refresh();
    });

    return () => cancelAnimationFrame(rafId);
  }, [pathname]);

  return <>{children}</>;
}
