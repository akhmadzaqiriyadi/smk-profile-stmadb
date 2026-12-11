"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

export interface PreFooterCtaProps {
  id?: string;
  sectionClassName?: string;
  revealClassName?: string;
  showLeftHatch?: boolean;
  title: string;
  description: string;
  primaryLabel: string;
  onPrimaryClick: () => void;
  secondaryLabel: string;
  secondaryHref: string;
}

export function PreFooterCta({
  id,
  sectionClassName = "bg-white pt-8 pb-12 sm:pt-10 sm:pb-20",
  revealClassName = "",
  showLeftHatch = false,
  title,
  description,
  primaryLabel,
  onPrimaryClick,
  secondaryLabel,
  secondaryHref,
}: PreFooterCtaProps) {
  return (
    <section id={id} className={sectionClassName}>
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div
          className={`relative overflow-hidden rounded-[22px] bg-[#091322] px-5 py-8 text-white sm:rounded-[28px] sm:px-16 sm:py-14 ${revealClassName}`}
        >
          {showLeftHatch && (
            <div
              aria-hidden="true"
              className="bg-diag-hatch-dark pointer-events-none absolute inset-y-0 left-0 w-[380px] opacity-65"
            />
          )}
          <div
            aria-hidden="true"
            className="hero-skylight pointer-events-none absolute -top-28 -right-12 h-[420px] w-[460px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(9,19,34,0) 70%)",
            }}
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[660px]">
              <h2 className="text-[22px] leading-[1.2] font-black tracking-[-0.025em] text-white sm:text-[34px]">
                {title}
              </h2>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#D1D5DB] sm:mt-3 sm:text-[15.5px]">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <MagneticButton
                onClick={onPrimaryClick}
                className="solar-gradient-btn inline-flex h-[44px] w-full items-center justify-between rounded-full pr-1.5 pl-5 text-[13.5px] font-bold text-white sm:h-[52px] sm:w-auto sm:gap-2.5 sm:pr-2 sm:pl-5.5 sm:text-[14px]"
              >
                <span>{primaryLabel}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#091322]/20 sm:h-[36px] sm:w-[36px]">
                  <ArrowUpRight className="h-3.5 w-3.5 text-white sm:h-4 sm:w-4" />
                </span>
              </MagneticButton>

              <Link
                href={secondaryHref}
                className="inline-flex h-[44px] w-full items-center justify-center rounded-full border border-[#7DD3FC]/35 bg-[#38BDF8]/10 px-5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#38BDF8]/20 sm:h-[52px] sm:w-auto sm:px-6 sm:text-[14px]"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
