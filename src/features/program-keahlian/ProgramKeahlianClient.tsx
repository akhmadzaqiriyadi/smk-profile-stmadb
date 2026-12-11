"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { LiquidGlassNav } from "@/components/layout/LiquidGlassNav";
import { QuietFooter } from "@/components/layout/QuietFooter";
import { ContactModal } from "@/components/ui/ContactModal";
import { PreFooterCta } from "@/components/ui/PreFooterCta";
import { SubpageHero } from "@/components/ui/SubpageHero";
import { MAJORS } from "@/data/school";
import { useSubpageMotion } from "@/hooks/useSubpageMotion";
import { smoothScrollToTop } from "@/components/layout/SmoothScrollProvider";

function findMajorByCode(code?: string | null) {
  if (!code) return MAJORS[6]; // Default TJKT matching FigCraft showcase
  return MAJORS.find((m) => m.code.toLowerCase() === code.toLowerCase()) ?? MAJORS[6];
}

export function ProgramKeahlianClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();

  const paramCode = searchParams.get("jurusan");
  const [selection, setSelection] = useState<{
    fromParam: string | null;
    code: string;
  } | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState(
    "Informasi Program Keahlian & PKL"
  );

  useSubpageMotion(rootRef, { prefix: "jurusan" });

  const selectedCode =
    selection && selection.fromParam === paramCode
      ? selection.code
      : findMajorByCode(paramCode).code;
  const major = findMajorByCode(selectedCode);
  const otherMajors = MAJORS.filter((m) => m.code !== major.code);

  const handleSelectMajor = (code: string, scrollUp = false) => {
    if (code === major.code) return;
    setSelection({ fromParam: paramCode, code });
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("jurusan", code);
      window.history.replaceState({}, "", url.toString());
    }
    if (scrollUp) smoothScrollToTop();

    requestAnimationFrame(() => {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.querySelectorAll(".major-swap-anim"),
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42, stagger: 0.04, ease: "power3.out" }
        );
      }
    });
  };

  const openContact = (subject?: string) => {
    setContactSubject(subject ?? `Informasi Program Keahlian ${major.code}`);
    setContactOpen(true);
  };

  return (
    <div ref={rootRef} className="relative min-h-screen overflow-x-clip bg-[#F0F7FE]">
      <LiquidGlassNav activeSection="program-keahlian" onOpenContact={openContact} />

      <main ref={contentRef} className="relative overflow-x-clip">
        {/* 1. COMPACT SUB-PAGE HERO WITH PARALLAX SCROLLING + 7-MAJOR SWITCHER RAIL */}
        <SubpageHero
          prefix="jurusan"
          imageSrc="/images/hero-smkn1adw.jpg"
          imageAlt="Kampus SMK Negeri 1 Adiwerna"
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Program Keahlian", href: "/#program-keahlian" },
            { label: major.code },
          ]}
          title={`${major.name} (${major.code})`}
          titleClassName="major-swap-anim mt-2.5 text-[26px] leading-[1.15] font-black tracking-[-0.03em] text-white sm:mt-3 sm:text-[48px] sm:leading-[1.13]"
          description={<span className="major-swap-anim inline">{major.summary}</span>}
        >
          {/* 7-Major Interactive Switcher Rail */}
          <div
            role="tablist"
            aria-label="Pilih Program Keahlian"
            className="jurusan-hero-reveal mt-6 flex flex-wrap gap-1.5 sm:mt-8 sm:gap-2"
          >
            {MAJORS.map((item) => {
              const isActive = item.code === major.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectMajor(item.code)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold transition-all sm:px-4 sm:py-2 sm:text-[12px] ${
                    isActive
                      ? "bg-[#FF5A1F] text-white shadow-[0_6px_18px_rgba(255,90,31,0.35)]"
                      : "border border-white/20 bg-white/8 text-[#D1D5DB] hover:bg-white/15"
                  }`}
                >
                  {isActive ? `${item.code} · AKTIF` : item.code}
                </button>
              );
            })}
          </div>
        </SubpageHero>

        {/* 2. 01 PROFIL KOMPETENSI KEAHLIAN & DOUBLE-BEZEL LAB SHOWCASE */}
        <section className="bg-arch-grid relative py-12 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="jurusan-reveal major-swap-anim lg:col-span-6">
                <p className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#0369A1] uppercase sm:text-[12px]">
                  01 · PROFIL KOMPETENSI KEAHLIAN
                </p>
                <h2 className="mt-2 text-[22px] leading-[1.2] font-black tracking-[-0.025em] text-[#091322] sm:text-[34px]">
                  {major.heroSubheadline}
                </h2>

                {/* Borderless Spec Ledger */}
                <dl className="mt-7 divide-y divide-[#D0E4F5] border-y border-[#B0CFE9]">
                  <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <dt className="shrink-0 text-[12px] font-medium text-[#6B7280] sm:text-[13px]">
                      Kode &amp; Bidang Keahlian
                    </dt>
                    <dd className="text-[13.5px] font-bold text-[#091322] sm:text-right sm:text-[14.5px]">
                      {major.code} · {major.cluster}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <dt className="shrink-0 text-[12px] font-medium text-[#6B7280] sm:text-[13px]">
                      Mitra Kelas Industri
                    </dt>
                    <dd className="text-[13.5px] font-bold text-[#0369A1] sm:text-right sm:text-[14.5px]">
                      {major.industryPartner}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <dt className="shrink-0 text-[12px] font-medium text-[#6B7280] sm:text-[13px]">
                      Sarana Praktikum
                    </dt>
                    <dd className="text-[13.5px] font-bold text-[#091322] sm:text-right sm:text-[14.5px]">
                      {major.facilities}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <dt className="shrink-0 text-[12px] font-medium text-[#6B7280] sm:text-[13px]">
                      Model Pembelajaran
                    </dt>
                    <dd className="text-[13px] font-medium text-[#091322] sm:text-right sm:text-[14px]">
                      {major.learningModel}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right Column: Double-Bezel Lab Showcase */}
              <div className="jurusan-reveal major-swap-anim lg:col-span-6">
                <div className="overflow-hidden rounded-[18px] border border-[#C5DFF5] bg-white p-2.5 sm:rounded-[22px]">
                  <div className="relative h-[195px] w-full overflow-hidden rounded-[12px] bg-[#091322] sm:h-[280px] sm:rounded-[14px]">
                    <Image
                      key={major.code}
                      src={major.labImage}
                      alt={major.labTitle}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="px-3 pt-4 pb-2 sm:px-4">
                    <h3 className="text-[15.5px] font-bold text-[#091322] sm:text-[17px]">
                      {major.labTitle}
                    </h3>
                    <p className="mt-1 text-[12.5px] text-[#6B7280] sm:text-[13.5px]">
                      {major.labSubtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 02 CAPAIAN PEMBELAJARAN & KURIKULUM */}
        <section className="bg-white py-12 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="jurusan-reveal major-swap-anim">
              <p className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#0369A1] uppercase sm:text-[12px]">
                02 · CAPAIAN PEMBELAJARAN &amp; KURIKULUM
              </p>
              <h2 className="mt-1.5 text-[23px] font-black tracking-[-0.025em] text-[#091322] sm:text-[34px]">
                Kompetensi Kejuruan yang Dikuasai Siswa
              </h2>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 sm:mt-9 lg:grid-cols-12 lg:gap-10">
              <div
                className="jurusan-reveal major-swap-anim bg-diag-hatch-light relative flex flex-col justify-between overflow-hidden rounded-[18px] p-6 text-white sm:rounded-[20px] sm:p-8 lg:col-span-4"
                style={{
                  background: "linear-gradient(135deg, #FF6B24 0%, #E84A0C 100%)",
                }}
              >
                <div>
                  <p className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#FFE4D4] uppercase sm:text-[11px]">
                    Kurikulum Fase E &amp; F · 3 Tahun
                  </p>
                  <p className="mt-4 text-[17px] leading-[1.45] font-black sm:text-[21px]">
                    {major.curriculumFocus}
                  </p>
                </div>
                <p className="mt-6 text-[12.5px] leading-[1.6] text-[#FFE4D4] sm:text-[13.5px]">
                  {major.curriculumNote}
                </p>
              </div>

              {/* 4-Row Borderless Ledger */}
              <div className="jurusan-reveal major-swap-anim divide-y divide-[#D0E4F5] border-y border-[#B0CFE9] lg:col-span-8">
                {major.curriculumModules.map((mod) => (
                  <div
                    key={mod.num}
                    className="flex items-start gap-4 py-4 sm:gap-6 sm:py-5"
                  >
                    <span className="shrink-0 font-mono text-[12.5px] font-bold text-[#0369A1] sm:text-[13.5px]">
                      {mod.num}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-bold text-[#091322] sm:text-[17px]">
                        {mod.title}
                      </h3>
                      <p className="mt-1 text-[12.5px] leading-[1.6] text-[#4B5563] sm:text-[14px]">
                        {mod.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. 03 PENGELOLA JURUSAN & TENAGA PENDIDIK PRODUKTIF (OBSIDIAN) */}
        <section className="relative overflow-hidden bg-[#091322] py-12 text-white sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-12 h-[420px] w-[480px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(56,189,248,0.2) 0%, rgba(9,19,34,0) 70%)",
            }}
          />

          <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="jurusan-reveal major-swap-anim lg:col-span-4">
                <p className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#38BDF8] uppercase sm:text-[12px]">
                  03 · PENGELOLA &amp; GURU PRODUKTIF
                </p>
                <h2 className="mt-2 text-[23px] leading-[1.2] font-black tracking-[-0.025em] text-white sm:text-[34px]">
                  Struktur Pengelola &amp; Tenaga Pendidik {major.code}
                </h2>
                <p className="mt-4 text-[13.5px] leading-[1.65] text-[#9CA3AF] sm:text-[15px]">
                  Didampingi tim pendidik produktif, kepala bengkel, kelompok kerja
                  Teaching Factory &amp; Prakerin, serta pengelola Tempat Uji Kompetensi
                  (TUK).
                </p>
              </div>

              <dl className="jurusan-reveal major-swap-anim divide-y divide-[#1E3454] border-y border-[#1E3454] lg:col-span-8">
                {major.roster.map((row) => (
                  <div
                    key={row.role}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:py-4"
                  >
                    <dt
                      className={`font-mono text-[11px] tracking-[0.06em] uppercase sm:col-span-5 sm:text-[12px] ${
                        row.featured ? "font-bold text-[#38BDF8]" : "font-medium text-[#9CA3AF]"
                      }`}
                    >
                      {row.role}
                    </dt>
                    <dd
                      className={`sm:col-span-7 ${
                        row.featured
                          ? "text-[15.5px] font-bold text-white sm:text-[17px]"
                          : "text-[14px] font-medium text-[#E5E7EB] sm:text-[15.5px]"
                      }`}
                    >
                      {row.name}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 5. 04 PROSPEK KARIER, TEACHING FACTORY & PROGRAM LAINNYA (BORDERLESS MATRIX) */}
        <section className="bg-arch-grid relative py-12 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="jurusan-reveal">
              <p className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#0369A1] uppercase sm:text-[12px]">
                04 · PROSPEK KARIER &amp; PROGRAM LAINNYA
              </p>
            </div>

            <div className="jurusan-reveal major-swap-anim mt-5 border-y border-[#A8CBE8] bg-white/65">
              <div className="grid grid-cols-1 divide-y divide-[#D0E4F5] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                <div className="p-5 sm:p-7">
                  <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#0369A1] uppercase">
                    Prospek Karier Lulusan
                  </p>
                  <ul className="mt-3.5 space-y-2.5 text-[13.5px] font-medium text-[#1F2937] sm:text-[14.5px]">
                    {major.careerProspects.map((career) => (
                      <li key={career}>{career}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 sm:p-7">
                  <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#0369A1] uppercase">
                    Teaching Factory &amp; PKL
                  </p>
                  <ul className="mt-3.5 space-y-2.5 text-[13.5px] font-medium text-[#1F2937] sm:text-[14.5px]">
                    {major.tefaHighlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 sm:p-7">
                  <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#0369A1] uppercase">
                    Program Keahlian Lainnya
                  </p>
                  <ul className="mt-3.5 space-y-2 text-[13.5px] font-medium text-[#1F2937] sm:text-[14px]">
                    {otherMajors.map((other) => (
                      <li key={other.code}>
                        <button
                          type="button"
                          onClick={() => handleSelectMajor(other.code, true)}
                          className="group flex w-full cursor-pointer items-center justify-between text-left transition-colors hover:text-[#0369A1]"
                        >
                          <span>
                            <span className="font-mono font-bold text-[#FF5A1F]">
                              {other.code}
                            </span>{" "}
                            · {other.name}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. PRE-FOOTER JURUSAN CTA */}
        <PreFooterCta
          sectionClassName="bg-white pt-4 pb-12 sm:pt-6 sm:pb-20"
          title="Informasi Program Keahlian & PKL"
          description={`Konsultasi kurikulum kelas industri, penjadwalan Praktik Kerja Lapangan (PKL), maupun informasi penerimaan peserta didik ${major.code}.`}
          primaryLabel="Hubungi Jurusan"
          onPrimaryClick={() => openContact(`Informasi Program Keahlian ${major.code}`)}
          secondaryLabel="Lihat Semua Jurusan"
          secondaryHref="/#program-keahlian"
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
