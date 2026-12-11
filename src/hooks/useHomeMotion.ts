"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * GSAP + ScrollTrigger choreography matching salutions-web-v2
 * with responsive GPU-composited Hero Parallax Scrolling.
 */
export function useHomeMotion(rootRef: React.RefObject<HTMLDivElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const counters = gsap.utils.toArray<HTMLElement>(".metric-counter");

      gsap.set(".hero-reveal", { y: 24, opacity: 0 });
      counters.forEach((el) => {
        el.textContent = "0";
      });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(".hero-reveal", {
        y: 0,
        opacity: 1,
        duration: 0.72,
        stagger: 0.08,
        clearProps: "transform",
      });

      counters.forEach((el, idx) => {
        const target = Number(el.dataset.target || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.45,
          delay: 0.16 + idx * 0.1,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}`;
          },
        });
      });

      // Desktop / Tablet: full multi-layer parallax + bento float
      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          ".hero-bg-parallax",
          { yPercent: 0, scale: 1.14 },
          {
            yPercent: 26,
            scale: 1.14,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: "#beranda",
              start: "top top",
              end: "bottom top",
              scrub: 0.16,
            },
          }
        );

        gsap.fromTo(
          ".hero-mid-parallax",
          { yPercent: 0 },
          {
            yPercent: 16,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: "#beranda",
              start: "top top",
              end: "bottom top",
              scrub: 0.16,
            },
          }
        );

        gsap.fromTo(
          ".hero-foreground-parallax",
          { y: 0, opacity: 1 },
          {
            y: -92,
            opacity: 0.12,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: "#beranda",
              start: "top top",
              end: "80% top",
              scrub: 0.16,
            },
          }
        );

        gsap.fromTo(
          ".stats-bento-parallax",
          { y: 28 },
          {
            y: -22,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: "#profil",
              start: "top 98%",
              end: "top 22%",
              scrub: 0.18,
            },
          }
        );

        // Ambient solar skylight breathing inside desktop dark sections only
        gsap.to(".hero-skylight", {
          y: 18,
          scale: 1.06,
          duration: 6.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      // Mobile touch: single pure-GPU translate3d drift with 160ms interpolation for buttery touch swipe
      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          ".hero-bg-parallax",
          { yPercent: 0, scale: 1.08 },
          {
            yPercent: 16,
            scale: 1.08,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: "#beranda",
              start: "top top",
              end: "bottom top",
              scrub: 0.16,
            },
          }
        );
      });

      // Program Keahlian horizontal row stagger
      gsap.fromTo(
        ".major-row",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.58,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: "#program-keahlian", start: "top 85%", once: true },
        }
      );

      // Dark Bidang ADB section reveal
      gsap.fromTo(
        ".adb-reveal",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.68,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: { trigger: "#bidang-adb", start: "top 85%", once: true },
        }
      );

      // Magazine News Collage stagger reveal
      gsap.fromTo(
        ".news-card",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.68,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: { trigger: "#berita", start: "top 85%", once: true },
        }
      );

      // Closing reveals (#bkk + #kontak) individually
      gsap.utils.toArray<HTMLElement>(".closing-reveal").forEach((el) => {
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
        mm.revert();
      };
    },
    { scope: rootRef }
  );
}
