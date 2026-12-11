"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

let activeLenis: Lenis | null = null;

export function smoothScrollToTop() {
  if (activeLenis) {
    activeLenis.scrollTo(0, {
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
  } else if (typeof window !== "undefined") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export function smoothScrollToSection(selector: string) {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;
  if (activeLenis) {
    activeLenis.scrollTo(el, {
      offset: -96,
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    activeLenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      if (activeLenis === lenis) activeLenis = null;
    };
  }, []);

  useEffect(() => {
    const scrollToHash = () => {
      if (typeof window === "undefined" || !window.location.hash) return false;
      const hash = window.location.hash;
      window.setTimeout(() => {
        smoothScrollToSection(hash);
      }, 80);
      return true;
    };

    if (!scrollToHash()) {
      if (activeLenis) {
        activeLenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    }

    const onHashChange = () => {
      scrollToHash();
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [pathname]);

  return <>{children}</>;
}
