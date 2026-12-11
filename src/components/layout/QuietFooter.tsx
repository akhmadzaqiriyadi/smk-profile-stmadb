"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { FOOTER_COLUMNS } from "@/data/school";
import { smoothScrollToTop } from "@/components/layout/SmoothScrollProvider";

interface QuietFooterProps {
  onOpenContact?: (subject?: string) => void;
}

export function QuietFooter({ onOpenContact }: QuietFooterProps) {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";
  const [visible, setVisible] = useState(false);
  const ringRef = useRef<SVGCircleElement>(null);
  const ringRadius = 21;
  const ringCircumference = 2 * Math.PI * ringRadius;

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

      if (ringRef.current) {
        ringRef.current.style.strokeDashoffset = `${ringCircumference * (1 - progress)}`;
      }

      const nextVisible = y > 320;
      setVisible((prev) => (prev === nextVisible ? prev : nextVisible));
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    const rafId = window.requestAnimationFrame(updateScroll);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [ringCircumference]);

  return (
    <footer className="relative bg-[#091322] text-white">
      <div className="mx-auto max-w-[1360px] px-4 pt-9 pb-6 sm:px-8 sm:pt-12 sm:pb-8 lg:px-12">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Col 1: School Crest + Full Institutional Address */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Image
                src="/images/adb.png"
                alt="Logo SMK Negeri 1 Adiwerna"
                width={44}
                height={44}
                className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11"
              />
              <div>
                <p className="text-[14.5px] font-bold text-white sm:text-[16px]">
                  SMK Negeri 1 Adiwerna
                </p>
                <p className="mt-0.5 text-[11.5px] text-[#9CA3AF] sm:text-[13px]">
                  Asean Eco School · Kab. Tegal
                </p>
              </div>
            </div>

            <address className="mt-4 max-w-sm text-[12px] leading-[1.65] text-[#9CA3AF] not-italic sm:mt-5 sm:text-[13px]">
              Jl. Raya II, PO BOX 24, Kec. Adiwerna,
              <br />
              Kab. Tegal, Provinsi Jawa Tengah 52194
              <br />
              Telp. (0283) 443768 · mail@smkn1adw.sch.id
            </address>
          </div>

          {/* Col 2–4: Structured School Links */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-[12px] font-bold text-[#38BDF8] sm:text-[13px]">
                  {col.heading}
                </h3>
                <ul className="mt-3 space-y-2 text-[12.5px] text-[#D1D5DB] sm:mt-4 sm:space-y-2.5 sm:text-[14px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.label === "Kontak Kami" && onOpenContact && isHome ? (
                        <button
                          type="button"
                          onClick={() => onOpenContact("Kontak Kami — SMK Negeri 1 Adiwerna")}
                          className="cursor-pointer text-left transition-colors hover:text-[#38BDF8]"
                        >
                          {link.label}
                        </button>
                      ) : (
                        <Link
                          href={link.href}
                          className="transition-colors hover:text-[#38BDF8]"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[#1E3454] pt-5 text-[11.5px] sm:mt-12 sm:flex-row sm:items-center sm:pt-6 sm:text-[13px]">
          <p className="text-[#9CA3AF]">
            © 2026 SMK Negeri 1 Adiwerna. Hak cipta dilindungi.
          </p>
          <p className="font-bold text-[#FF8A4C]">
            Dirancang oleh SALUTIONS
          </p>
        </div>
      </div>

      {/* Floating Scroll-to-Top Arrow with Solar Scroll Progress Ring */}
      <button
        type="button"
        onClick={smoothScrollToTop}
        aria-label="Kembali ke atas halaman"
        title="Kembali ke atas"
        className={`group fixed right-4 bottom-5 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#091322] text-white shadow-[0_14px_34px_rgba(9,19,34,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FF5A1F] hover:shadow-[0_14px_34px_rgba(255,90,31,0.45)] sm:right-7 sm:bottom-7 sm:h-[52px] sm:w-[52px] ${
          visible
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        >
          <circle
            cx="24"
            cy="24"
            r={ringRadius}
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="2"
          />
          <circle
            ref={ringRef}
            cx="24"
            cy="24"
            r={ringRadius}
            fill="none"
            stroke="#FF5A1F"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringCircumference}
            className="transition-[stroke] duration-200 group-hover:stroke-white"
          />
        </svg>
        <ArrowUp className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 sm:h-[18px] sm:w-[18px]" />
      </button>
    </footer>
  );
}
