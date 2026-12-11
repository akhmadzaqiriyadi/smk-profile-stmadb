"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LiquidGlassNav } from "@/components/layout/LiquidGlassNav";
import { QuietFooter } from "@/components/layout/QuietFooter";
import { ContactModal } from "@/components/ui/ContactModal";
import { PreFooterCta } from "@/components/ui/PreFooterCta";
import { SubpageHero } from "@/components/ui/SubpageHero";
import {
  ADB_ACHIEVEMENT_HIGHLIGHTS,
  ADB_DISCIPLINE_RULES,
  ADB_ERAPOR_PORTAL,
  ADB_HUMAS_CARDS,
  ADB_HUMAS_METRICS,
  ADB_KALENDER_PENDIDIKAN,
  ADB_SARPRAS_FACILITIES,
  ADB_UNIFORM_RULES,
} from "@/data/school";
import { useSubpageMotion } from "@/hooks/useSubpageMotion";
import { smoothScrollToSection } from "@/components/layout/SmoothScrollProvider";

type BidangAnchorId = "akademik" | "kesiswaan" | "humas" | "sarpras";

const BIDANG_TABS: { id: BidangAnchorId; label: string }[] = [
  { id: "akademik", label: "01 · AKADEMIK" },
  { id: "kesiswaan", label: "02 · KESISWAAN" },
  { id: "humas", label: "03 · HUMAS & DUDI" },
  { id: "sarpras", label: "04 · SARANA PRASARANA" },
];

export function BidangAdbClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<BidangAnchorId>("akademik");
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState(
    "Layanan Bidang ADB & DUDI — SMK Negeri 1 Adiwerna"
  );

  useSubpageMotion(rootRef, { prefix: "adb", revealSelector: ".adb-page-reveal" });

  const handleJump = (id: BidangAnchorId) => {
    setActiveTab(id);
    smoothScrollToSection(`#${id}`);
  };

  const openContact = (subject?: string) => {
    setContactSubject(
      subject ?? "Layanan Bidang ADB & DUDI — SMK Negeri 1 Adiwerna"
    );
    setContactOpen(true);
  };

  return (
    <div ref={rootRef} className="relative min-h-screen overflow-x-clip bg-[#F0F7FE]">
      <LiquidGlassNav activeSection="bidang-adb" onOpenContact={openContact} />

      <main className="relative overflow-x-clip">
        {/* 1. COMPACT HERO + 4-BIDANG ANCHOR SWITCHER RAIL */}
        <SubpageHero
          prefix="adb"
          imageSrc="/images/hero-smkn1adw.jpg"
          imageAlt="Kampus SMK Negeri 1 Adiwerna"
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Bidang ADB" },
            { label: "Tata Kelola Layanan Sekolah" },
          ]}
          title={
            <>
              Bidang ADB &amp; Tata Kelola
              <span className="block">Layanan Sekolah</span>
            </>
          }
          description="Sinergi empat bidang layanan wakil kepala sekolah—Akademik, Kesiswaan, Hubungan Masyarakat & DUDI, serta Sarana Prasarana—dalam menyelenggarakan pendidikan vokasi terstandar industri."
        >
          <div className="adb-hero-reveal mt-6 flex flex-wrap items-center gap-2 sm:mt-8">
            {BIDANG_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleJump(tab.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 font-mono text-[11px] font-bold tracking-[0.04em] transition-colors sm:text-[12px] ${
                    isActive
                      ? "bg-[#FF5A1F] text-white"
                      : "border border-white/20 bg-white/10 text-[#D1D5DB] hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}

            <a
              href={ADB_ERAPOR_PORTAL.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[#FF8A4C]/40 bg-[#FF5A1F]/15 px-4 py-2 font-mono text-[11px] font-bold tracking-[0.04em] text-[#38BDF8] transition-colors hover:bg-[#FF5A1F]/25 sm:text-[12px]"
            >
              <span>PORTAL eRAPOR</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </SubpageHero>

        {/* 2. SECTION 01: BIDANG AKADEMIK & KURIKULUM (BLUEPRINT ICE) */}
        <section
          id="akademik"
          className="bg-arch-grid relative border-b border-[#D0E4F5] bg-[#F0F7FE] py-12 sm:py-20"
        >
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
              {/* Left Column: Kalender Pendidikan Ledger */}
              <div className="adb-page-reveal lg:col-span-6">
                <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#0369A1] uppercase sm:text-[12px]">
                  01 · BIDANG AKADEMIK &amp; KURIKULUM
                </p>
                <h2 className="mt-2.5 text-[24px] leading-[1.18] font-black tracking-[-0.03em] text-[#091322] sm:text-[34px] sm:leading-[1.2]">
                  Kalender Pendidikan &amp;
                  <span className="block">Layanan eRapor Sekolah</span>
                </h2>

                <div className="mt-7">
                  <p className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#0369A1] uppercase sm:text-[11px]">
                    KALENDER PENDIDIKAN TAHUN AJARAN
                  </p>

                  <div className="mt-3 divide-y divide-[#D0E4F5] border-y border-[#A8CBE8]">
                    {ADB_KALENDER_PENDIDIKAN.map((item) => (
                      <div
                        key={item.period}
                        className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-start sm:gap-4"
                      >
                        <div className="font-mono text-[11px] font-bold tracking-[0.06em] text-[#0369A1] sm:col-span-4 sm:pt-0.5">
                          {item.period}
                        </div>
                        <div className="sm:col-span-8">
                          <h3 className="text-[14.5px] font-bold text-[#091322] sm:text-[15px]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-[12.5px] leading-relaxed text-[#6B7280]">
                            {item.summary}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Double-Bezel eRapor Showcase */}
              <div className="adb-page-reveal lg:col-span-6">
                <div className="rounded-[22px] border border-[#C5DFF5] bg-white p-2 sm:p-2.5">
                  <div className="relative overflow-hidden rounded-[16px] bg-[#091322] p-5 text-white sm:p-8">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-28 -right-16 h-[340px] w-[340px] rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(9,19,34,0) 70%)",
                      }}
                    />

                    <div className="relative z-10">
                      <p className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#38BDF8] uppercase sm:text-[11px]">
                        {ADB_ERAPOR_PORTAL.eyebrow}
                      </p>
                      <h3 className="mt-2.5 text-[20px] leading-snug font-black tracking-[-0.02em] sm:text-[24px]">
                        {ADB_ERAPOR_PORTAL.title}
                      </h3>
                      <p className="mt-2.5 text-[13px] leading-[1.6] text-[#D1D5DB] sm:text-[14px]">
                        {ADB_ERAPOR_PORTAL.description}
                      </p>

                      <dl className="mt-6 divide-y divide-[#1E3454] border-y border-[#1E3454]">
                        <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:items-center">
                          <dt className="font-mono text-[10.5px] font-bold text-[#9CA3AF] uppercase sm:col-span-5">
                            Alamat Portal
                          </dt>
                          <dd className="text-[13.5px] font-bold text-[#38BDF8] sm:col-span-7">
                            <a
                              href={ADB_ERAPOR_PORTAL.portalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
                            >
                              {ADB_ERAPOR_PORTAL.hostLabel}
                            </a>
                          </dd>
                        </div>

                        <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:items-center">
                          <dt className="font-mono text-[10.5px] font-bold text-[#9CA3AF] uppercase sm:col-span-5">
                            Skema Kurikulum
                          </dt>
                          <dd className="text-[13.5px] font-medium text-white sm:col-span-7">
                            {ADB_ERAPOR_PORTAL.curriculum}
                          </dd>
                        </div>

                        <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:items-center">
                          <dt className="font-mono text-[10.5px] font-bold text-[#9CA3AF] uppercase sm:col-span-5">
                            Akses Pengguna
                          </dt>
                          <dd className="text-[13.5px] font-medium text-white sm:col-span-7">
                            {ADB_ERAPOR_PORTAL.users}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <a
                          href={ADB_ERAPOR_PORTAL.portalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="solar-gradient-btn group inline-flex h-[46px] items-center gap-2.5 rounded-full pr-1.5 pl-5 text-[13.5px] font-bold text-white"
                        >
                          <span>Buka Portal eRapor</span>
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#091322]/20">
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </a>
                        <span className="text-[12px] text-[#9CA3AF]">
                          {ADB_ERAPOR_PORTAL.note}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SECTION 02: BIDANG KESISWAAN & PEMBINAAN KARAKTER (PURE WHITE) */}
        <section id="kesiswaan" className="relative bg-white py-12 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="adb-page-reveal grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#0369A1] uppercase sm:text-[12px]">
                  02 · BIDANG KESISWAAN &amp; PEMBINAAN KARAKTER
                </p>
                <h2 className="mt-2.5 text-[24px] leading-[1.18] font-black tracking-[-0.03em] text-[#091322] sm:text-[34px] sm:leading-[1.2]">
                  Seragam, Tata Tertib &amp;
                  <span className="block">Prestasi Peserta Didik</span>
                </h2>
              </div>

              <p className="text-[13.5px] leading-[1.6] text-[#4B5563] sm:text-[15px] lg:col-span-6">
                Pembinaan kedisiplinan budaya kerja industri (5R), kelengkapan
                seragam harian dan bengkel, serta pendampingan kontingen LKS dan
                Krenova.
              </p>
            </div>

            <div className="adb-page-reveal mt-8 grid grid-cols-1 divide-y divide-[#D0E4F5] border-y border-[#A8CBE8] lg:mt-10 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {/* Column 1: Ketentuan Seragam Siswa */}
              <div className="py-6 lg:py-7 lg:pr-7">
                <h3 className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#0369A1] uppercase">
                  KETENTUAN SERAGAM SISWA
                </h3>
                <div className="mt-5 space-y-4">
                  {ADB_UNIFORM_RULES.map((item) => (
                    <div key={item.day}>
                      <p className="font-mono text-[10.5px] font-bold text-[#0369A1]">
                        {item.day}
                      </p>
                      <p className="mt-0.5 text-[14.5px] font-bold text-[#091322]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-[#6B7280]">
                        {item.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 2: Tata Tertib & Budaya Kerja 5R */}
              <div className="py-6 lg:px-7 lg:py-7">
                <h3 className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#0369A1] uppercase">
                  TATA TERTIB &amp; BUDAYA KERJA 5R
                </h3>
                <div className="mt-5 space-y-4">
                  {ADB_DISCIPLINE_RULES.map((rule) => (
                    <div key={rule.index} className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-[11px] font-bold text-[#0369A1]">
                        {rule.index}
                      </span>
                      <div>
                        <p className="text-[14.5px] font-bold text-[#091322]">
                          {rule.title}
                        </p>
                        <p className="mt-0.5 text-[12.5px] text-[#6B7280]">
                          {rule.note}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 3: Prestasi Siswa Unggulan */}
              <div className="flex flex-col justify-between py-6 lg:py-7 lg:pl-7">
                <div>
                  <h3 className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#0369A1] uppercase">
                    PRESTASI SISWA UNGGULAN
                  </h3>
                  <div className="mt-5 space-y-4">
                    {ADB_ACHIEVEMENT_HIGHLIGHTS.map((item) => (
                      <div key={item.tag}>
                        <p className="font-mono text-[10.5px] font-bold text-[#0369A1]">
                          {item.tag}
                        </p>
                        <p className="mt-0.5 text-[14.5px] font-bold text-[#091322]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[12.5px] text-[#6B7280]">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#E6F1FB] pt-4">
                  <Link
                    href="/berita/"
                    className="group inline-flex items-center gap-1 text-[13.5px] font-bold text-[#0369A1] transition-colors hover:text-[#0284C7]"
                  >
                    <span>Lihat Arsip Prestasi di Portal Berita</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. SECTION 03: BIDANG HUMAS, DUDI & TEACHING FACTORY (MIDNIGHT NAVY) */}
        <section
          id="humas"
          className="relative overflow-hidden bg-[#091322] py-12 text-white sm:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-12 h-[420px] w-[460px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(56,189,248,0.2) 0%, rgba(9,19,34,0) 70%)",
            }}
          />

          <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="adb-page-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-[660px]">
                <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#38BDF8] uppercase sm:text-[12px]">
                  03 · BIDANG HUMAS, DUDI &amp; TEACHING FACTORY
                </p>
                <h2 className="mt-2.5 text-[24px] leading-[1.18] font-black tracking-[-0.03em] text-white sm:text-[34px] sm:leading-[1.2]">
                  313 Mitra Industri, Kelas Industri
                  <span className="block">&amp; Unit Teaching Factory</span>
                </h2>
              </div>

              <div className="grid grid-cols-3 divide-x divide-[#1E3454] lg:min-w-[440px]">
                {ADB_HUMAS_METRICS.map((metric) => (
                  <div key={metric.label} className="px-3 first:pl-0 last:pr-0 sm:px-5">
                    <p
                      className={`text-[24px] font-black tracking-[-0.03em] sm:text-[36px] ${
                        metric.accent ? "text-[#38BDF8]" : "text-white"
                      }`}
                    >
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#9CA3AF] sm:text-[12.5px]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 lg:grid-cols-3 lg:gap-6">
              {ADB_HUMAS_CARDS.map((card) => (
                <div
                  key={card.id}
                  className={`adb-page-reveal flex flex-col justify-between rounded-[20px] border p-6 sm:p-7 ${
                    card.featured
                      ? "border-[#FF5A1F]/40 bg-[#132642]"
                      : "border-[#233C61] bg-[#0F1D32]"
                  }`}
                >
                  <div>
                    <p className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#38BDF8] uppercase">
                      {card.tag}
                    </p>
                    <h3 className="mt-2.5 text-[18px] leading-snug font-bold text-white sm:text-[20px]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-[1.6] text-[#D1D5DB] sm:text-[13.5px]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#1E3454] pt-4">
                    {card.subLabel && card.partnersText ? (
                      <>
                        <p className="font-mono text-[10.5px] font-bold tracking-[0.08em] text-[#9CA3AF] uppercase">
                          {card.subLabel}
                        </p>
                        <p className="mt-2 text-[12.5px] leading-[1.65] font-medium text-[#E5E7EB]">
                          {card.partnersText}
                        </p>
                      </>
                    ) : (
                      <ul className="divide-y divide-[#1E3454]">
                        {card.rows?.map((row) => (
                          <li
                            key={row}
                            className="py-2.5 text-[13px] font-medium text-white first:pt-0 last:pb-0"
                          >
                            {row}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SECTION 04: BIDANG SARANA PRASARANA & LINGKUNGAN (BLUEPRINT ICE) */}
        <section
          id="sarpras"
          className="bg-arch-grid relative border-b border-[#D0E4F5] bg-[#F0F7FE] py-12 sm:py-20"
        >
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="adb-page-reveal max-w-[680px]">
              <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#0369A1] uppercase sm:text-[12px]">
                04 · BIDANG SARANA PRASARANA &amp; LINGKUNGAN
              </p>
              <h2 className="mt-2.5 text-[24px] leading-[1.18] font-black tracking-[-0.03em] text-[#091322] sm:text-[34px] sm:leading-[1.2]">
                Fasilitas Kampus 5 Hektar &amp;
                <span className="block">Bengkel Praktik Terpadu</span>
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
              {/* Left Double-Bezel Campus Photo Card */}
              <div className="adb-page-reveal flex flex-col rounded-[22px] border border-[#C5DFF5] bg-white p-2.5 lg:col-span-5">
                <div className="relative h-[195px] w-full overflow-hidden rounded-[14px] bg-[#091322] sm:h-[210px]">
                  <Image
                    src="/images/hero-smkn1adw.jpg"
                    alt="Kampus SMK Negeri 1 Adiwerna Adiwiyata & Eco School"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="px-3 pt-4 pb-2">
                  <h3 className="text-[16px] font-bold text-[#091322] sm:text-[17px]">
                    Kampus Adiwerna · 70% Akademik &amp; 30% Konservasi
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#6B7280] sm:text-[13px]">
                    Lahan ±5 hektar dilengkapi 2 kolam konservasi ekosistem,
                    hutan kota, serta sertifikasi ISO 14001:2015 Asean Eco
                    School.
                  </p>
                </div>
              </div>

              {/* Right 2x3 Bordered Facility Matrix */}
              <div className="adb-page-reveal overflow-hidden rounded-[22px] border border-[#C5DFF5] bg-white lg:col-span-7">
                <div className="grid h-full grid-cols-1 divide-y divide-[#D0E4F5] sm:grid-cols-2 sm:divide-x">
                  {ADB_SARPRAS_FACILITIES.map((item) => (
                    <div
                      key={item.code}
                      className="flex flex-col justify-center border-[#D0E4F5] p-5 sm:p-6"
                    >
                      <p className="font-mono text-[10.5px] font-bold tracking-[0.06em] text-[#0369A1] uppercase sm:text-[11px]">
                        {item.code}
                      </p>
                      <p className="mt-2 text-[13px] leading-[1.55] font-medium text-[#091322] sm:text-[13.5px]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. PRE-FOOTER CTA */}
        <PreFooterCta
          sectionClassName="bg-white pt-8 pb-12 sm:pt-12 sm:pb-20"
          revealClassName="adb-page-reveal"
          title="Layanan Informasi Bidang ADB & DUDI"
          description="Konsultasi jadwal Kalender Pendidikan, akses eRapor, tata tertib siswa, maupun pengajuan kemitraan industri dan Teaching Factory."
          primaryLabel="Hubungi Layanan ADB"
          onPrimaryClick={() => openContact()}
          secondaryLabel="Program Keahlian"
          secondaryHref="/program-keahlian/"
        />

        <QuietFooter onOpenContact={openContact} />
      </main>

      <ContactModal
        open={contactOpen}
        subject={contactSubject}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
