"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });

export interface SubpageMotionOptions {
  /** Selector prefix matching `#${prefix}-hero` and `.${prefix}-hero-*` classes. */
  prefix: string;
  /** Override for scroll-reveal elements when it differs from `.${prefix}-reveal`. */
  revealSelector?: string;
  /** Parallax vertical exit offset (px) for hero foreground. Defaults to `-52`. */
  fgScrollY?: number;
}

/**
 * Shared GSAP Hero Parallax + ScrollTrigger reveal orchestration for subpages.
 */
export function useSubpageMotion(
  rootRef: React.RefObject<HTMLDivElement | null>,
  { prefix, revealSelector, fgScrollY = -52 }: SubpageMotionOptions
) {
  useGSAP(
    () => {
      const heroTrigger = `#${prefix}-hero`;
      const heroReveal = `.${prefix}-hero-reveal`;
      const heroBg = `.${prefix}-hero-bg-parallax`;
      const heroFg = `.${prefix}-hero-fg-parallax`;
      const bodyReveal = revealSelector ?? `.${prefix}-reveal`;

      gsap.set(heroReveal, { y: 20, opacity: 0 });
      gsap.to(heroReveal, {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.fromTo(
        heroBg,
        { yPercent: 0, scale: 1.12 },
        {
          yPercent: 24,
          scale: 1.12,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: heroTrigger,
            start: "top top",
            end: "bottom top",
            scrub: 0.16,
          },
        }
      );

      gsap.fromTo(
        heroFg,
        { y: 0, opacity: 1 },
        {
          y: fgScrollY,
          opacity: 0.2,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: heroTrigger,
            start: "top top",
            end: "bottom top",
            scrub: 0.16,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(bodyReveal).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      const rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => {
        window.cancelAnimationFrame(rafId);
      };
    },
    { scope: rootRef }
  );
}
