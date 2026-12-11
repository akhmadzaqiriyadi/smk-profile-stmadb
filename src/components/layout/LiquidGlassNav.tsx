"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLiquidPill } from "@/hooks/useLiquidPill";
import { useHeaderScrollChrome, type NavSectionId } from "@/hooks/useScrollSpy";
import { useMobileDrawer } from "@/hooks/useMobileDrawer";
import { smoothScrollToSection, smoothScrollToTop } from "@/components/layout/SmoothScrollProvider";

interface LiquidGlassNavProps {
  activeSection: NavSectionId;
  onSelectSection?: (section: NavSectionId) => void;
  onOpenContact: (subject?: string) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string; href: string; selector?: string }[] = [
  { id: "beranda", label: "Beranda", href: "/" },
  { id: "profil", label: "Profil", href: "/profil/" },
  { id: "program-keahlian", label: "Program Keahlian", href: "/program-keahlian/" },
  { id: "bidang-adb", label: "Bidang ADB", href: "/bidang-adb/" },
  { id: "ekstrakurikuler", label: "Ekstrakurikuler", href: "/ekstrakurikuler/" },
  { id: "bkk", label: "BKK", href: "/bkk/" },
  { id: "berita", label: "Berita", href: "/berita/" },
];

export function LiquidGlassNav({
  activeSection,
  onSelectSection,
  onOpenContact,
}: LiquidGlassNavProps) {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";

  const { pillRef, registerItem, moveTo } = useLiquidPill<NavSectionId>(activeSection, {
    persistKey: "smk-top-nav-v2",
    bloom: true,
  });

  const { progressRef } = useHeaderScrollChrome();
  const {
    open: drawerOpen,
    mounted: drawerMounted,
    backdropRef,
    drawerRef,
    closeDrawer,
    toggleDrawer,
  } = useMobileDrawer();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof NAV_ITEMS)[number]
  ) => {
    if (
      item.id === "profil" ||
      item.id === "program-keahlian" ||
      item.id === "bidang-adb" ||
      item.id === "ekstrakurikuler" ||
      item.id === "bkk" ||
      item.id === "berita"
    ) {
      if (drawerOpen) closeDrawer();
      return;
    }

    if (isHome) {
      e.preventDefault();
      onSelectSection?.(item.id);
      moveTo(item.id, false);
      if (item.id === "beranda") {
        smoothScrollToTop();
      } else if (item.selector) {
        smoothScrollToSection(item.selector);
      }
      if (drawerOpen) closeDrawer();
      return;
    }

    if (drawerOpen) closeDrawer();
  };

  const handleKontakClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (drawerOpen) closeDrawer();
    if (isHome) {
      e.preventDefault();
      onOpenContact("Kontak Kami — SMK Negeri 1 Adiwerna");
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 py-3.5 sm:py-5">
        <div
          ref={progressRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-[60] h-[2.5px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#FF5A1F] via-[#FF8A4C] to-[#E84A0C]"
        />

        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-2.5 px-4 sm:px-8 lg:px-12">
          {/* Left Floating Brand Pill */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
            className="liquid-glass group flex h-[42px] shrink-0 items-center gap-2 rounded-full pr-4 pl-2 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.97] sm:h-[52px] sm:gap-2.5 sm:pr-5 sm:pl-3"
            aria-label="SMK Negeri 1 Adiwerna — Asean Eco School Beranda"
          >
            <Image
              src="/images/adb.png"
              alt="Logo SMK Negeri 1 Adiwerna"
              width={34}
              height={34}
              priority
              className="h-6.5 w-6.5 shrink-0 object-contain select-none sm:h-[34px] sm:w-[34px]"
            />
            <span className="flex flex-col leading-none">
              <span className="text-[11.5px] font-bold tracking-[-0.01em] text-[#091322] whitespace-nowrap sm:text-[13px]">
                SMKN 1 Adiwerna
              </span>
              <span className="mt-0.5 text-[9.5px] font-medium text-[#6B7280] whitespace-nowrap sm:text-[10.5px]">
                Asean Eco School
              </span>
            </span>
          </Link>

          {/* Center Floating Nav Pill (Exact 7 FigCraft Links) */}
          <nav
            aria-label="Navigasi utama"
            className="liquid-glass relative hidden h-[52px] overflow-visible items-center gap-0.5 rounded-full px-2 py-1.5 xl:flex"
          >
            <span
              ref={pillRef}
              aria-hidden="true"
              className="liquid-glass-active pointer-events-none absolute top-1.5 bottom-1.5 left-0 origin-center rounded-full opacity-0 backdrop-blur-md will-change-transform"
            />

            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  ref={registerItem(item.id)}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`relative z-10 rounded-full px-3.5 py-2 text-[14px] whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]/50 active:scale-[0.96] ${
                    isActive
                      ? "font-bold text-[#E84A0C]"
                      : "font-medium text-[#12233B] hover:text-[#091322]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Solar Orange CTA Pill + Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/#kontak"
              onClick={handleKontakClick}
              className="solar-gradient-btn hidden h-[52px] items-center gap-2.5 rounded-full pr-2 pl-5 text-[14px] font-bold text-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.97] sm:inline-flex"
            >
              <span>Kontak Kami</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#091322]/20">
                <ArrowUpRight className="h-4 w-4 text-white" />
              </span>
            </Link>

            <button
              type="button"
              onClick={toggleDrawer}
              aria-label={drawerOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={drawerOpen}
              className="liquid-glass flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full text-[#091322] transition-transform duration-150 active:scale-95 sm:h-[46px] sm:w-[46px] xl:hidden"
            >
              {drawerOpen ? <X className="h-4.5 w-4.5 sm:h-5 sm:w-5" /> : <Menu className="h-4.5 w-4.5 sm:h-5 sm:w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Drawer */}
      {drawerMounted && (
        <div className="fixed inset-0 z-40 xl:hidden">
          <div
            ref={backdropRef}
            onClick={closeDrawer}
            className="fixed inset-0 bg-[#091322]/55 backdrop-blur-sm"
          />
          <div
            ref={drawerRef}
            className="liquid-glass fixed inset-x-4 top-20 rounded-3xl p-4"
          >
            <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`mobile-nav-item flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-semibold transition-colors ${
                      isActive
                        ? "bg-[#FF5A1F]/10 text-[#E84A0C]"
                        : "text-[#091322] hover:bg-black/5"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-[#FF5A1F]" />}
                  </Link>
                );
              })}

              <Link
                href="/#kontak"
                onClick={handleKontakClick}
                className="mobile-nav-item solar-gradient-btn mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3 text-[14px] font-bold text-white"
              >
                <span>Kontak Kami</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
