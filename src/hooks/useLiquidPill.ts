"use client";

import { useRef, useEffect, useCallback } from "react";
import gsap from "gsap";

interface UseLiquidPillOptions {
  persistKey?: string;
  bloom?: boolean;
}

const lastPersistedTab = new Map<string, string>();

export function useLiquidPill<T extends string>(
  activeId: T,
  options: UseLiquidPillOptions = {}
) {
  const { persistKey, bloom = true } = options;

  const pillRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const activeRef = useRef<T>(activeId);
  const initializedRef = useRef(false);

  const registerItem = useCallback(
    (id: T) => (el: HTMLElement | null) => {
      itemRefs.current[id] = el;
    },
    []
  );

  const moveTo = useCallback(
    (id: string, immediate = false) => {
      const pill = pillRef.current;
      const target = itemRefs.current[id];
      if (!pill || !target) return;

      const x = target.offsetLeft;
      const width = target.offsetWidth;

      if (immediate) {
        gsap.set(pill, { x, width, scaleX: 1, scaleY: 1, opacity: 1 });
        return;
      }

      gsap.killTweensOf(pill);
      const tl = gsap.timeline();
      tl.to(
        pill,
        {
          x,
          width,
          opacity: 1,
          duration: bloom ? 0.54 : 0.42,
          ease: "power3.inOut",
        },
        0
      );

      if (bloom) {
        tl.to(
          pill,
          {
            scaleX: 1.16,
            scaleY: 1.38,
            boxShadow: "0 8px 24px rgba(255, 90, 31, 0.2)",
            duration: 0.22,
            ease: "power2.out",
          },
          0
        ).to(
          pill,
          {
            scaleX: 1,
            scaleY: 1,
            clearProps: "boxShadow",
            duration: 0.32,
            ease: "power3.out",
          },
          0.22
        );
      }
    },
    [bloom]
  );

  useEffect(() => {
    activeRef.current = activeId;

    if (!initializedRef.current) {
      initializedRef.current = true;
      const prev = persistKey ? lastPersistedTab.get(persistKey) : undefined;
      if (prev && prev !== activeId && itemRefs.current[prev]) {
        moveTo(prev, true);
        requestAnimationFrame(() => moveTo(activeId, false));
      } else {
        moveTo(activeId, true);
      }
      if (persistKey) lastPersistedTab.set(persistKey, activeId);
      return;
    }

    if (persistKey) lastPersistedTab.set(persistKey, activeId);
    moveTo(activeId, false);
  }, [activeId, moveTo, persistKey]);

  useEffect(() => {
    const onResize = () => moveTo(activeRef.current, true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [moveTo]);

  return { pillRef, registerItem, moveTo };
}
