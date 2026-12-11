"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";

export function useMobileDrawer() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const openDrawer = useCallback(() => {
    setMounted(true);
    setOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    if (!open) return;
    setOpen(false);
    const backdrop = backdropRef.current;
    const drawer = drawerRef.current;
    if (backdrop && drawer) {
      gsap.to(backdrop, { opacity: 0, duration: 0.22, ease: "power2.in" });
      gsap.to(drawer, {
        opacity: 0,
        y: -14,
        scale: 0.96,
        duration: 0.22,
        ease: "power2.in",
        onComplete: () => setMounted(false),
      });
    } else {
      setMounted(false);
    }
  }, [open]);

  const toggleDrawer = useCallback(() => {
    if (open) closeDrawer();
    else openDrawer();
  }, [open, closeDrawer, openDrawer]);

  useEffect(() => {
    if (!open || !mounted) return;
    const backdrop = backdropRef.current;
    const drawer = drawerRef.current;

    if (backdrop && drawer) {
      gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.26, ease: "power2.out" });
      gsap.fromTo(
        drawer,
        { opacity: 0, y: -16, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.36, ease: "back.out(1.3)" }
      );
      gsap.fromTo(
        drawer.querySelectorAll(".mobile-nav-item"),
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.045, delay: 0.06, ease: "power3.out" }
      );
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, mounted, closeDrawer]);

  return { open, mounted, backdropRef, drawerRef, closeDrawer, toggleDrawer };
}
