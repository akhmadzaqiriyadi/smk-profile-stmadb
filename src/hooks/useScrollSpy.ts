"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { usePathname } from "next/navigation";

export type NavSectionId =
  | "beranda"
  | "profil"
  | "program-keahlian"
  | "bidang-adb"
  | "ekstrakurikuler"
  | "bkk"
  | "berita";

/** Tracks active section across routes with programmatic click lock */
export function useSectionScrollSpy(initial: NavSectionId = "beranda") {
  const pathname = usePathname();
  const isProfilPage = pathname.startsWith("/profil");
  const isJurusanPage = pathname.startsWith("/program-keahlian");
  const isBidangAdbPage = pathname.startsWith("/bidang-adb");
  const isEkskulPage = pathname.startsWith("/ekstrakurikuler");
  const isBkkPage = pathname.startsWith("/bkk");
  const isBeritaPage = pathname.startsWith("/berita");
  const [homeSection, setHomeSection] = useState<NavSectionId>(initial);
  const lockUntilRef = useRef(0);

  const selectSection = useCallback((section: NavSectionId) => {
    lockUntilRef.current = Date.now() + 850;
    setHomeSection(section);
  }, []);

  useEffect(() => {
    if (
      isProfilPage ||
      isJurusanPage ||
      isBidangAdbPage ||
      isEkskulPage ||
      isBkkPage ||
      isBeritaPage
    ) {
      return;
    }

    const sections: { id: NavSectionId; domId: string }[] = [
      { id: "bkk", domId: "bkk" },
      { id: "berita", domId: "berita" },
      { id: "bidang-adb", domId: "bidang-adb" },
      { id: "program-keahlian", domId: "program-keahlian" },
      { id: "profil", domId: "profil" },
    ];

    let ticking = false;
    const onScroll = () => {
      if (Date.now() < lockUntilRef.current || ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY + 260;

        for (const item of sections) {
          const el = document.getElementById(item.domId);
          if (el && y >= el.offsetTop) {
            setHomeSection((prev) => (prev === item.id ? prev : item.id));
            return;
          }
        }
        setHomeSection((prev) => (prev === "beranda" ? prev : "beranda"));
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [
    isProfilPage,
    isJurusanPage,
    isBidangAdbPage,
    isEkskulPage,
    isBkkPage,
    isBeritaPage,
  ]);

  const activeSection: NavSectionId = isProfilPage
    ? "profil"
    : isJurusanPage
      ? "program-keahlian"
      : isBidangAdbPage
        ? "bidang-adb"
        : isEkskulPage
          ? "ekstrakurikuler"
          : isBkkPage
            ? "bkk"
            : isBeritaPage
              ? "berita"
              : homeSection;
  return { activeSection, selectSection };
}

/** Tracks top scroll progress indicator without React re-renders */
export function useHeaderScrollChrome() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      if (progressRef.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        progressRef.current.style.transform = `scaleX(${pct})`;
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return { progressRef };
}
