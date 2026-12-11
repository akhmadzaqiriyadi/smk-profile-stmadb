"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Factory,
  GraduationCap,
} from "lucide-react";
import { LiquidGlassNav } from "@/components/layout/LiquidGlassNav";
import { QuietFooter } from "@/components/layout/QuietFooter";
import { PartnerMarquee } from "@/components/ui/PartnerMarquee";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { LandingKontakSection } from "@/features/home/LandingKontakSection";
import { PreFooterCta } from "@/components/ui/PreFooterCta";
import {
  ADB_DIVISIONS,
  MAJORS,
  NEWS_ITEMS,
  SCHOOL_CONTACT,
  SCHOOL_STATS,
  type SchoolStat,
} from "@/data/school";
import { useHomeUI } from "@/hooks/useHomeUI";
import { useHomeMotion } from "@/hooks/useHomeMotion";
import { useSectionScrollSpy } from "@/hooks/useScrollSpy";
import { smoothScrollToSection } from "@/components/layout/SmoothScrollProvider";

function StatVectorIcon({ id, variant }: { id: SchoolStat["id"]; variant: SchoolStat["variant"] }) {
  const iconClass =
    variant === "solar"
      ? "h-4 w-4 text-white sm:h-5 sm:w-5"
      : variant === "obsidian"
        ? "h-3.5 w-3.5 text-[#38BDF8] sm:h-4.5 sm:w-4.5"
        : "h-3.5 w-3.5 text-[#0369A1] sm:h-4.5 sm:w-4.5";
  switch (id) {
    case "pendidik":
      return <GraduationCap className={iconClass} />;
    case "kependidikan":
      return <Briefcase className={iconClass} />;
    case "rombel":
      return <Building2 className={iconClass} />;
    case "dudi":
      return <Factory className={iconClass} />;
  }
}

export function HomeClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { state, setAdbDivision } = useHomeUI();

  const { activeSection, selectSection } = useSectionScrollSpy("beranda");
  useHomeMotion(rootRef);
  const [kontakTopicSignal, setKontakTopicSignal] = useState<{
    topic: string;
    nonce: number;
  } | null>(null);

  const jumpToLandingKontak = (topic?: string) => {
    const matched =
      topic && topic.toLowerCase().includes("bkk")
        ? SCHOOL_CONTACT.topics[2]
        : topic && topic.toLowerCase().includes("pkl")
          ? SCHOOL_CONTACT.topics[1]
          : SCHOOL_CONTACT.topics[0];
    setKontakTopicSignal((prev) => ({
      topic: matched,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
    smoothScrollToSection("#kontak");
  };

  const activeDivision =
    ADB_DIVISIONS.find((d) => d.id === state.activeAdb) ?? ADB_DIVISIONS[2];

  const featuredNews = NEWS_ITEMS[0];
  const wideNews = NEWS_ITEMS[1];
  const socialNews = NEWS_ITEMS[2];
  const darkNews = NEWS_ITEMS[3];

  return (
    <div ref={rootRef} className="relative min-h-screen overflow-x-clip bg-[#F0F7FE]">
      <LiquidGlassNav
        activeSection={activeSection}
        onSelectSection={selectSection}
        onOpenContact={jumpToLandingKontak}
      />

      <main className="relative overflow-x-clip">
        {/* 1. FULL-BLEED HERO WITH MULTI-LAYER GSAP PARALLAX SCROLLING */}
        <section
          id="beranda"
          className="relative flex min-h-[545px] items-center overflow-hidden bg-[#091322] pt-24 pb-20 sm:min-h-[720px] sm:pt-36 sm:pb-32 lg:min-h-[740px]"
        >
          {/* Parallax Layer 1: Authentic Campus Photo */}
          <div
            aria-hidden="true"
            className="hero-bg-parallax pointer-events-none absolute inset-x-0 -top-24 -bottom-24 will-change-transform"
          >
            <Image
              src="/images/hero-smkn1adw.jpg"
              alt="Kampus SMK Negeri 1 Adiwerna Kabupaten Tegal"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Exact FigCraft Hero Obsidian Directional & Bottom Scrims */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(9,19,34,0.95) 0%, rgba(9,19,34,0.72) 48%, rgba(9,19,34,0.22) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[160px] sm:h-[220px]"
            style={{
              background:
                "linear-gradient(to top, rgba(9,19,34,0.92) 0%, rgba(9,19,34,0) 100%)",
            }}
          />

          {/* Parallax Layer 2: Mid-depth Architectural Grid */}
          <div
            aria-hidden="true"
            className="hero-mid-parallax bg-arch-grid-dark pointer-events-none absolute inset-x-0 -top-10 -bottom-10 opacity-30 will-change-transform"
          />

          {/* Parallax Layer 3: Foreground Formal Institutional Typography */}
          <div className="hero-foreground-parallax relative z-10 mx-auto w-full max-w-[1360px] px-4 will-change-transform sm:px-8 lg:px-12">
            <div className="max-w-[840px]">
              <p className="hero-reveal text-[11.5px] font-medium text-[#38BDF8] sm:text-[15px]">
                SMK Negeri 1 Adiwerna · Kabupaten Tegal
              </p>

              <h1 className="hero-reveal mt-2.5 text-[26px] leading-[1.15] font-black tracking-[-0.03em] text-white sm:mt-3.5 sm:text-[58px] sm:leading-[1.13]">
                Pendidikan Vokasi Unggul
                <span className="block">Berbudaya Industri.</span>
              </h1>

              <p className="hero-reveal mt-3.5 max-w-[620px] text-[13.5px] leading-[1.58] text-[#E2E6ED] sm:mt-5 sm:text-[18px] sm:leading-[1.6]">
                Menyelenggarakan pendidikan kejuruan pada tujuh program keahlian teknik
                melalui pembelajaran praktik bengkel, Teaching Factory, serta kemitraan
                bersama dunia usaha dan dunia industri.
              </p>

              <div className="hero-reveal mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
                <MagneticButton
                  onClick={() => smoothScrollToSection("#program-keahlian")}
                  className="solar-gradient-btn inline-flex h-[44px] w-full items-center justify-between rounded-full pr-1.5 pl-5 text-[13.5px] font-bold text-white sm:h-[56px] sm:w-auto sm:gap-3.5 sm:pr-2 sm:pl-6 sm:text-[15px]"
                >
                  <span>Program Keahlian</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#091322]/20 sm:h-10 sm:w-10">
                    <ArrowRight className="h-3.5 w-3.5 text-white sm:h-4 sm:w-4" />
                  </span>
                </MagneticButton>

                <Link
                  href="/profil/"
                  className="inline-flex h-[44px] w-full items-center justify-center rounded-full border border-[#7DD3FC]/35 bg-[#38BDF8]/10 px-5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#38BDF8]/20 sm:h-[56px] sm:w-auto sm:px-7 sm:text-[15px]"
                >
                  Profil Sekolah
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. SLEEK OVERLAPPING BENTO STATS (No Concentric Circles, Optimized Mobile Proportions) */}
        <section
          id="profil"
          aria-label="Ringkasan Profil Sekolah"
          className="relative z-20 mx-auto -mt-9 max-w-[1360px] px-4 sm:-mt-12 sm:px-8 lg:px-12"
        >
          <div className="stats-bento-parallax rounded-[18px] border border-[#C5DFF5] bg-white p-2 shadow-[0_22px_50px_-14px_rgba(9,19,34,0.14)] will-change-transform sm:rounded-[22px] sm:p-2.5">
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 lg:grid-cols-[420fr_268fr_268fr_274fr]">
              {SCHOOL_STATS.map((stat) => {
                if (stat.variant === "solar") {
                  return (
                    <div
                      key={stat.id}
                      className="bg-diag-hatch-light relative col-span-3 flex flex-col justify-between overflow-hidden rounded-[12px] p-3.5 text-white sm:min-h-[144px] sm:rounded-[14px] sm:p-5 lg:col-span-1"
                      style={{
                        background:
                          "linear-gradient(135deg, #FF6B24 0%, #E84A0C 100%)",
                      }}
                    >
                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-white/20 sm:h-[38px] sm:w-[38px] sm:rounded-[10px]">
                          <StatVectorIcon id={stat.id} variant={stat.variant} />
                        </span>
                        <span className="text-[10.5px] font-medium text-[#FFE4D4] sm:text-[12px]">
                          {stat.badgeText}
                        </span>
                      </div>

                      <div className="relative z-10 mt-3 flex items-end gap-3 sm:mt-4 sm:gap-4">
                        <p
                          className="metric-counter text-[30px] leading-none font-black tracking-[-0.03em] sm:text-[44px]"
                          data-target={stat.value}
                        >
                          {stat.value}
                        </p>
                        <div className="pb-0.5">
                          <p className="text-[13.5px] leading-tight font-bold sm:text-[16px]">
                            {stat.label}
                          </p>
                          <p className="mt-0.5 text-[10.5px] text-[#FFE4D4] sm:text-[12px]">
                            {stat.sublabel}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                }

                if (stat.variant === "obsidian") {
                  return (
                    <div
                      key={stat.id}
                      className="bg-diag-hatch-orange relative flex flex-col justify-between overflow-hidden rounded-[12px] bg-[#091322] p-2.5 text-white sm:min-h-[144px] sm:rounded-[14px] sm:p-[18px]"
                    >
                      <div className="relative z-10 flex items-start justify-between gap-1.5 sm:gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-[8px] border border-[#233C61] bg-[#162B47] sm:h-9 sm:w-9 sm:rounded-[10px]">
                          <StatVectorIcon id={stat.id} variant={stat.variant} />
                        </span>
                        <p
                          className="metric-counter text-[20px] leading-none font-black tracking-[-0.02em] text-[#38BDF8] sm:text-[34px]"
                          data-target={stat.value}
                        >
                          {stat.value}
                        </p>
                      </div>
                      <div className="relative z-10 mt-3 sm:mt-4">
                        <p className="text-[11px] leading-tight font-bold text-white sm:text-[15px]">
                          {stat.label}
                        </p>
                        <p className="mt-0.5 text-[9.5px] leading-tight text-[#9CA3AF] sm:text-[12px]">
                          {stat.sublabel}
                        </p>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={stat.id}
                    className="flex flex-col justify-between rounded-[12px] border border-[#C5DFF5]/70 bg-[#F0F7FE] p-2.5 sm:min-h-[144px] sm:rounded-[14px] sm:p-[18px]"
                  >
                    <div className="flex items-start justify-between gap-1.5 sm:gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-[8px] border border-[#C5DFF5] bg-white sm:h-9 sm:w-9 sm:rounded-[10px]">
                        <StatVectorIcon id={stat.id} variant={stat.variant} />
                      </span>
                      <p
                        className="metric-counter text-[20px] leading-none font-black tracking-[-0.02em] text-[#091322] sm:text-[34px]"
                        data-target={stat.value}
                      >
                        {stat.value}
                      </p>
                    </div>
                    <div className="mt-3 sm:mt-4">
                      <p className="text-[11px] leading-tight font-bold text-[#091322] sm:text-[15px]">
                        {stat.label}
                      </p>
                      <p className="mt-0.5 text-[9.5px] leading-tight text-[#6B7280] sm:text-[12px]">
                        {stat.sublabel}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. PROGRAM KEAHLIAN — BORDERLESS EDITORIAL SPECIFICATION LIST */}
        <section
          id="program-keahlian"
          className="bg-arch-grid relative py-12 sm:py-24"
        >
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-3 sm:gap-5 lg:flex-row lg:items-end">
              <h2 className="text-[24px] leading-[1.18] font-black tracking-[-0.03em] text-[#091322] sm:text-[42px] sm:leading-[1.15]">
                Program Keahlian
                <span className="block">SMK Negeri 1 Adiwerna</span>
              </h2>

              <p className="max-w-[480px] text-[13.5px] leading-[1.58] text-[#4B5563] sm:text-[16px] sm:leading-[1.6]">
                Kurikulum kejuruan disusun selaras mitra industri di bidang bangunan,
                elektronika, kelistrikan, permesinan, pengelasan, otomotif, dan jaringan.
              </p>
            </div>

            <div className="mt-7 border-t border-[#B0CFE9] sm:mt-12">
              {MAJORS.map((major, idx) => (
                <Link
                  key={major.code}
                  href={`/program-keahlian/?jurusan=${major.code}`}
                  className={`major-row group flex w-full cursor-pointer flex-col gap-1.5 py-3.5 text-left transition-colors duration-200 hover:bg-white/75 md:flex-row md:items-center md:justify-between md:px-3 md:py-5 ${
                    idx === MAJORS.length - 1
                      ? "border-b border-[#B0CFE9]"
                      : "border-b border-[#C5DFF5]"
                  }`}
                >
                  <div className="flex flex-col gap-0.5 md:flex-row md:items-center md:gap-10">
                    <span className="w-20 shrink-0 text-[13px] font-bold tracking-[0.02em] text-[#FF5A1F] sm:w-24 sm:text-[18px]">
                      {major.code}
                    </span>
                    <div>
                      <h3 className="text-[14.5px] leading-snug font-bold text-[#091322] transition-colors group-hover:text-[#0369A1] sm:text-[19px]">
                        {major.name}
                      </h3>
                      <p className="mt-1 hidden text-[14px] text-[#4B5563] sm:block">
                        {major.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-2 md:justify-end md:gap-3">
                    <span className="text-[11.5px] font-semibold text-[#4B5563] sm:text-[14px] sm:font-bold sm:text-[#1E3A5F]">
                      {major.facilities}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#6B7280] opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0284C7] group-hover:opacity-100 sm:h-4 sm:w-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 4. TATA KELOLA AKADEMIK & KEMITRAAN SEKOLAH (FULL-BLEED OBSIDIAN #090A0D) */}
        <section
          id="bidang-adb"
          className="relative overflow-hidden bg-[#091322] py-12 text-white sm:py-24"
        >
          {/* Left subtle diagonal hatch + Right Sky ambient glow matching FigCraft */}
          <div
            aria-hidden="true"
            className="bg-diag-hatch-dark pointer-events-none absolute top-0 left-0 h-[220px] w-[360px] opacity-65 sm:h-[260px] sm:w-[420px]"
          />
          <div
            aria-hidden="true"
            className="hero-skylight pointer-events-none absolute -top-36 -right-24 h-[560px] w-[560px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(56,189,248,0.18) 0%, rgba(9,19,34,0) 68%)",
            }}
          />

          <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
              {/* Left Column: Heading + Editorial Rail List */}
              <div className="adb-reveal flex flex-col justify-between lg:col-span-5">
                <div>
                  <h2 className="text-[24px] leading-[1.18] font-black tracking-[-0.03em] text-white sm:text-[40px] sm:leading-[1.15]">
                    Tata Kelola Akademik
                    <span className="block">dan Kemitraan Sekolah</span>
                  </h2>
                  <p className="mt-3 max-w-[500px] text-[13.5px] leading-[1.58] text-[#9CA3AF] sm:mt-4 sm:text-[16px] sm:leading-[1.6]">
                    Sinergi empat bidang layanan sekolah dalam pembelajaran, kesiswaan,
                    sarana praktik, dan penyaluran lulusan.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Pilih Bidang Layanan Sekolah"
                  className="mt-6 border-t border-[#1E3454] sm:mt-9"
                >
                  {ADB_DIVISIONS.map((div) => {
                    const isActive = div.id === activeDivision.id;
                    return (
                      <button
                        key={div.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setAdbDivision(div.id)}
                        className={`block w-full cursor-pointer border-b border-[#1E3454] text-left transition-all duration-200 ${
                          isActive
                            ? "my-1 rounded-[12px] bg-[#132642] px-4 py-3.5 sm:rounded-[14px] sm:px-5 sm:py-5"
                            : "px-1 py-3.5 hover:bg-white/[0.03] hover:px-3 sm:py-5"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 sm:gap-3">
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="h-2 w-2 shrink-0 rounded-full bg-[#FF5A1F] sm:h-2.5 sm:w-2.5"
                            />
                          )}
                          <span
                            className={`text-[15.5px] font-bold sm:text-[20px] ${
                              isActive ? "text-white" : "text-[#E5E7EB]"
                            }`}
                          >
                            {div.title}
                          </span>
                        </div>
                        <p
                          className={`mt-1.5 text-[12px] leading-snug sm:mt-2 sm:text-[14px] ${
                            isActive
                              ? "pl-4.5 font-medium text-[#FF8A4C] sm:pl-5.5"
                              : "text-[#9CA3AF]"
                          }`}
                        >
                          {div.railSummary}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Taller Double-Bezel Showcase + Unified Mitra Industri Bar */}
              <div className="adb-reveal flex min-w-0 flex-col justify-between gap-4 sm:gap-6 lg:col-span-7">
                <div className="flex flex-1 flex-col overflow-hidden rounded-[20px] border border-[#233C61] bg-[#0F1D32] p-2 sm:rounded-[24px] sm:p-2.5">
                  <div className="relative h-[185px] w-full shrink-0 overflow-hidden rounded-[14px] bg-[#091322] sm:h-[316px] sm:rounded-[16px] lg:h-[340px]">
                    <Image
                      key={activeDivision.id}
                      src={activeDivision.showcaseImage}
                      alt={activeDivision.showcaseTitle}
                      fill
                      className="object-cover transition-opacity duration-300"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to bottom, rgba(9,19,34,0.06) 0%, rgba(9,19,34,0.78) 100%)",
                      }}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-3.5 py-4 sm:px-6 sm:py-6">
                    <div>
                      <h3 className="text-[16px] leading-snug font-bold text-white sm:text-[22px]">
                        {activeDivision.showcaseTitle}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-[1.58] text-[#9CA3AF] sm:mt-2.5 sm:text-[14px] sm:leading-[1.6]">
                        {activeDivision.showcaseDesc}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#1E3454] pt-3.5 sm:mt-5 sm:pt-4">
                      <Link
                        href={`/bidang-adb/#${activeDivision.id}`}
                        className="group inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] pr-1.5 pl-4 py-1.5 text-[12.5px] font-bold text-white transition-all hover:bg-[#E84A0C] sm:text-[13px]"
                      >
                        <span>Detail {activeDivision.title}</span>
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#091322]/25">
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </Link>

                      <Link
                        href="/bidang-adb/"
                        className="group inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#38BDF8] transition-colors hover:text-[#7DD3FC] sm:text-[13px]"
                      >
                        <span>Portal Bidang ADB</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>

                <PartnerMarquee />
              </div>
            </div>
          </div>
        </section>

        {/* 5. BERITA & INFORMASI SEKOLAH — WHITE + BLUEPRINT GRID + MAGAZINE COLLAGE */}
        <section
          id="berita"
          className="bg-arch-grid relative bg-white py-12 sm:py-20"
        >
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end sm:gap-3">
              <h2 className="text-[24px] leading-[1.18] font-black tracking-[-0.03em] text-[#091322] sm:text-[40px] sm:leading-[1.15]">
                Berita &amp; Informasi Sekolah
              </h2>

              <Link
                href="/berita/"
                className="group inline-flex cursor-pointer items-center gap-1.5 self-start text-[13px] font-bold text-[#0369A1] transition-colors hover:text-[#0284C7] sm:gap-2 sm:self-auto sm:text-[15px]"
              >
                <span>Lihat Semua Berita</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" />
              </Link>
            </div>

            {/* Asymmetric Collage Matching FigCraft */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-12 lg:gap-6">
              {/* Left Tall LKS Poster */}
              <Link
                href={`/berita/?artikel=${featuredNews.id}`}
                className="news-card group relative min-h-[250px] cursor-pointer overflow-hidden rounded-[20px] bg-[#091322] text-left sm:rounded-[24px] lg:col-span-6 lg:row-span-2 lg:min-h-[468px]"
              >
                <Image
                  src={featuredNews.imageSrc}
                  alt={featuredNews.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="bg-diag-hatch-light pointer-events-none absolute top-0 right-0 h-28 w-40 opacity-50"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[210px] sm:h-[310px]"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(9,19,34,0) 0%, rgba(9,19,34,0.72) 45%, rgba(9,19,34,0.96) 100%)",
                  }}
                />
                <div className="absolute inset-x-4 bottom-4 z-10 text-white sm:inset-x-8 sm:bottom-8">
                  <p className="text-[11px] font-bold text-[#38BDF8] sm:text-[13px]">
                    {featuredNews.meta} · {featuredNews.views.toLocaleString("id-ID")} views
                  </p>
                  <h3 className="mt-1.5 text-[17.5px] leading-[1.25] font-black sm:mt-2 sm:text-[26px]">
                    {featuredNews.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-[#D1D5DB] sm:mt-2.5 sm:text-[14px]">
                    {featuredNews.excerpt}
                  </p>
                </div>
              </Link>

              {/* Top Right Wide Split Card (TEXT LEFT, PHOTO RIGHT) */}
              <Link
                href={`/berita/?artikel=${wideNews.id}`}
                className="news-card bg-diag-hatch-subtle group relative grid cursor-pointer grid-cols-1 gap-3 overflow-hidden rounded-[18px] border border-[#C5DFF5] bg-[#F0F7FE] p-2 text-left transition-colors hover:border-[#0284C7]/45 sm:grid-cols-12 sm:gap-4 sm:rounded-[22px] sm:p-2.5 lg:col-span-6"
              >
                <div className="flex flex-col justify-between p-3 sm:col-span-6 sm:p-5">
                  <div>
                    <p className="text-[11px] font-bold text-[#0369A1] sm:text-[12px]">
                      {wideNews.meta} · {wideNews.views.toLocaleString("id-ID")} views
                    </p>
                    <h3 className="mt-1.5 text-[15.5px] leading-snug font-bold text-[#091322] group-hover:text-[#0369A1] sm:mt-2 sm:text-[21px]">
                      {wideNews.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[12px] leading-relaxed text-[#4B5563] sm:mt-4 sm:text-[13px]">
                    {wideNews.excerpt}
                  </p>
                </div>

                <div className="relative min-h-[150px] overflow-hidden rounded-[12px] bg-white sm:col-span-6 sm:min-h-[198px] sm:rounded-[14px]">
                  <Image
                    src={wideNews.imageSrc}
                    alt={wideNews.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
              </Link>

              {/* Bottom Right-Left Overlay Card (Donor Darah) */}
              <Link
                href={`/berita/?artikel=${socialNews.id}`}
                className="news-card group relative min-h-[175px] cursor-pointer overflow-hidden rounded-[18px] bg-[#091322] text-left sm:min-h-[226px] sm:rounded-[22px] lg:col-span-3"
              >
                <Image
                  src={socialNews.imageSrc}
                  alt={socialNews.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[150px] sm:h-[170px]"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(9,19,34,0) 0%, rgba(9,19,34,0.94) 100%)",
                  }}
                />
                <div className="absolute inset-x-4 bottom-4 z-10 text-white sm:inset-x-5 sm:bottom-5">
                  <p className="text-[10.5px] font-bold text-[#38BDF8] sm:text-[11px]">
                    {socialNews.meta} · {socialNews.views.toLocaleString("id-ID")} views
                  </p>
                  <h3 className="mt-1 text-[14.5px] leading-snug font-bold sm:mt-1.5 sm:text-[17px]">
                    {socialNews.title}
                  </h3>
                </div>
              </Link>

              {/* Bottom Right-Right Dark Workshop Card */}
              <Link
                href={`/berita/?artikel=${darkNews.id}`}
                className="news-card group relative flex min-h-[185px] cursor-pointer flex-col justify-between overflow-hidden rounded-[18px] bg-[#091322] p-2.5 text-left text-white sm:min-h-[226px] sm:rounded-[22px] sm:p-3 lg:col-span-3"
              >
                <div
                  aria-hidden="true"
                  className="bg-diag-hatch-dark pointer-events-none absolute right-0 bottom-0 h-28 w-40 opacity-75"
                />
                <div className="relative z-10 h-[96px] w-full overflow-hidden rounded-[12px] bg-white sm:h-[106px] sm:rounded-[14px]">
                  <Image
                    src={darkNews.imageSrc}
                    alt={darkNews.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="relative z-10 px-1.5 pt-2.5 pb-1 sm:px-2 sm:pt-3 sm:pb-2">
                  <p className="text-[10.5px] font-bold text-[#38BDF8] sm:text-[11px]">
                    {darkNews.meta} · {darkNews.views.toLocaleString("id-ID")} views
                  </p>
                  <h3 className="mt-1 text-[14.5px] leading-snug font-bold group-hover:text-[#38BDF8] sm:text-[17px]">
                    {darkNews.title}
                  </h3>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* 6. OBSIDIAN PRE-FOOTER CTA (Layanan Informasi & Kemitraan) */}
        <PreFooterCta
          id="bkk"
          sectionClassName="bg-white pt-4 pb-12 sm:pt-6 sm:pb-20"
          revealClassName="closing-reveal"
          showLeftHatch
          title="Layanan Informasi & Kemitraan"
          description="Informasi penerimaan peserta didik, program kerja sama industri, Bursa Kerja Khusus (BKK), dan Tracer Study alumni."
          primaryLabel="Hubungi Kami"
          onPrimaryClick={() => jumpToLandingKontak("Informasi PPDB")}
          secondaryLabel="Tracer Study & BKK"
          secondaryHref="/bkk/"
        />

        {/* 7. KONTAK RESMI & LAYANAN KAMPUS (LANDING SECTION DI ATAS FOOTER) */}
        <LandingKontakSection selectedTopicSignal={kontakTopicSignal} />

        <QuietFooter onOpenContact={jumpToLandingKontak} />
      </main>
    </div>
  );
}
