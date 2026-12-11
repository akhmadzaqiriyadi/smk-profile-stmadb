"use client";

import Image from "next/image";
import { INDUSTRY_PARTNERS } from "@/data/school";

export function PartnerMarquee() {
  const repeatedPartners = [...INDUSTRY_PARTNERS, ...INDUSTRY_PARTNERS];

  return (
    <div className="overflow-hidden rounded-[18px] border border-[#233C61] bg-[#0F1D32] p-4 sm:rounded-[20px] sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-[11px] font-medium text-[#9CA3AF] sm:text-[12px]">
          Mitra Dunia Usaha &amp; Kelas Industri
        </p>
        <p className="font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[#38BDF8] sm:text-[11.5px]">
          313 MITRA · 10+ KELAS INDUSTRI
        </p>
      </div>

      <div className="partner-marquee-group relative mt-4 overflow-hidden sm:mt-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#0F1D32] to-transparent sm:w-14"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#0F1D32] to-transparent sm:w-14"
        />

        <div className="partner-marquee-track items-center">
          {repeatedPartners.map((partner, idx) => {
            const isClone = idx >= INDUSTRY_PARTNERS.length;
            return (
              <div
                key={`${partner.id}-${idx}`}
                title={`${partner.name} — ${partner.role}`}
                aria-hidden={isClone}
                className="flex h-14 w-[142px] shrink-0 items-center justify-center border-r border-[#233C61] px-4 py-2 transition-transform duration-300 hover:scale-105 sm:h-16 sm:w-[176px] sm:px-6"
              >
                <Image
                  src={`${partner.src}?v=2`}
                  alt={isClone ? "" : partner.name}
                  width={partner.width}
                  height={partner.height}
                  loading="eager"
                  className="max-h-9 w-auto max-w-[106px] object-contain opacity-90 transition-opacity duration-200 hover:opacity-100 select-none sm:max-h-11 sm:max-w-[132px]"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
