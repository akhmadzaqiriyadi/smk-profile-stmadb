"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface SubpageHeroProps {
  /** Selector prefix matching `#${prefix}-hero` and `.${prefix}-hero-*`. */
  prefix: string;
  imageSrc: string;
  imageAlt: string;
  minHeightClass?: string;
  breadcrumbs?: BreadcrumbItem[];
  topSlot?: ReactNode;
  title: ReactNode;
  titleClassName?: string;
  description?: ReactNode;
  children?: ReactNode;
}

export function SubpageHero({
  prefix,
  imageSrc,
  imageAlt,
  minHeightClass = "min-h-[420px] pt-28 pb-12 sm:min-h-[490px] sm:pt-36 sm:pb-14",
  breadcrumbs,
  topSlot,
  title,
  titleClassName = "mt-2.5 text-[26px] leading-[1.15] font-black tracking-[-0.03em] text-white sm:mt-3 sm:text-[48px] sm:leading-[1.13]",
  description,
  children,
}: SubpageHeroProps) {
  return (
    <section
      id={`${prefix}-hero`}
      className={`relative flex items-end overflow-hidden bg-[#091322] ${minHeightClass}`}
    >
      <div
        aria-hidden="true"
        className={`${prefix}-hero-bg-parallax pointer-events-none absolute inset-x-0 -top-20 -bottom-20 will-change-transform`}
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(9,19,34,0.95) 0%, rgba(9,19,34,0.78) 52%, rgba(9,19,34,0.44) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[180px]"
        style={{
          background:
            "linear-gradient(to top, rgba(9,19,34,0.95) 0%, rgba(9,19,34,0) 100%)",
        }}
      />

      <div
        className={`${prefix}-hero-fg-parallax relative z-10 mx-auto w-full max-w-[1360px] px-4 will-change-transform sm:px-8 lg:px-12`}
      >
        {topSlot}

        <div className="max-w-4xl">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <p
              className={`${prefix}-hero-reveal text-[12px] font-medium text-[#38BDF8] sm:text-[14px]`}
            >
              {breadcrumbs.map((crumb, idx) => (
                <span key={crumb.label}>
                  {idx > 0 && <span className="mx-2 text-white/40">/</span>}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:underline">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span>{crumb.label}</span>
                  )}
                </span>
              ))}
            </p>
          )}

          <h1 className={`${prefix}-hero-reveal ${titleClassName}`}>{title}</h1>

          {description && (
            <p
              className={`${prefix}-hero-reveal mt-3 max-w-[780px] text-[13.5px] leading-[1.6] text-[#E2E6ED] sm:mt-4 sm:text-[17px]`}
            >
              {description}
            </p>
          )}
        </div>

        {children}
      </div>
    </section>
  );
}
