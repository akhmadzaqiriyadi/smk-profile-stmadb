"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { LiquidGlassNav } from "@/components/layout/LiquidGlassNav";
import { QuietFooter } from "@/components/layout/QuietFooter";
import { ContactModal } from "@/components/ui/ContactModal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PreFooterCta } from "@/components/ui/PreFooterCta";
import { SubpageHero } from "@/components/ui/SubpageHero";
import {
  BKK_BMW_PILLARS,
  BKK_HRD_CONTACT,
  BKK_PIPELINE_STEPS,
  BKK_RECRUITMENT_TRACKS,
  MAJORS,
} from "@/data/school";
import { useSubpageMotion } from "@/hooks/useSubpageMotion";
import { smoothScrollToSection } from "@/components/layout/SmoothScrollProvider";

type AnchorTabId = "alur-bkk" | "rekrutmen-dudi" | "tracer-study";

export function BkkClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeAnchor, setActiveAnchor] = useState<AnchorTabId>("alur-bkk");
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState(
    "Layanan Bursa Kerja Khusus (BKK) — SMK Negeri 1 Adiwerna"
  );

  // Interactive Tracer Study Drawer/Modal state
  const [tracerOpen, setTracerOpen] = useState(false);
  const [alumniName, setAlumniName] = useState("");
  const [gradYear, setGradYear] = useState("2025");
  const [majorCode, setMajorCode] = useState("TJKT");
  const [bmwStatus, setBmwStatus] = useState<"Bekerja" | "Melanjutkan Studi" | "Wirausaha">("Bekerja");
  const [destination, setDestination] = useState("");
  const [tracerSubmitted, setTracerSubmitted] = useState(false);

  useSubpageMotion(rootRef, { prefix: "bkk" });

  const jumpTo = (id: AnchorTabId) => {
    setActiveAnchor(id);
    smoothScrollToSection(`#${id}`);
  };

  const openContact = (subject?: string) => {
    setContactSubject(
      subject ?? "Layanan Bursa Kerja Khusus (BKK) — SMK Negeri 1 Adiwerna"
    );
    setContactOpen(true);
  };

  const handleTracerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTracerSubmitted(true);
  };

  const closeTracer = () => {
    setTracerOpen(false);
    setTracerSubmitted(false);
  };

  return (
    <div ref={rootRef} className="relative min-h-screen overflow-x-clip bg-[#F0F7FE]">
      <LiquidGlassNav activeSection="bkk" onOpenContact={openContact} />

      <main className="relative overflow-x-clip">
        {/* 1. HERO SECTION */}
        <SubpageHero
          prefix="bkk"
          imageSrc="/images/news-kampus.jpg"
          imageAlt="Penandatanganan Kemitraan DUDI dan Bursa Kerja Khusus SMKN 1 Adiwerna"
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Bidang Humas", href: "/bidang-adb/#humas" },
            { label: "Bursa Kerja Khusus (BKK)" },
          ]}
          title={
            <>
              Bursa Kerja Khusus (BKK)
              <span className="block">&amp; Tracer Study Alumni</span>
            </>
          }
          description="Jembatan penempatan kerja lulusan SMK Negeri 1 Adiwerna bersama 313 mitra industri nasional, seleksi rekrutmen kampus, dan penelusuran karier alumni."
        >
          {/* Anchor Switcher Rail */}
          <div
            role="navigation"
            aria-label="Navigasi bagian layanan BKK"
            className="bkk-hero-reveal mt-6 flex flex-wrap gap-1.5 sm:mt-8 sm:gap-2"
          >
            {(
              [
                { id: "alur-bkk", label: "01 · ALUR PENYALURAN" },
                { id: "rekrutmen-dudi", label: "02 · REKRUTMEN DUDI" },
                { id: "tracer-study", label: "03 · TRACER STUDY BMW" },
              ] as const
            ).map((tab) => {
              const isActive = activeAnchor === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => jumpTo(tab.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold transition-all sm:px-4 sm:py-2 sm:text-[12px] ${
                    isActive
                      ? "bg-[#FF5A1F] text-white shadow-[0_6px_18px_rgba(255,90,31,0.35)]"
                      : "border border-white/20 bg-white/8 text-[#D1D5DB] hover:bg-white/15"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setTracerOpen(true)}
              className="cursor-pointer rounded-full border border-[#38BDF8]/45 bg-[#38BDF8]/12 px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/22 sm:px-4 sm:py-2 sm:text-[12px]"
            >
              ISI TRACER STUDY ↗
            </button>
          </div>
        </SubpageHero>

        {/* 2. 01 LAYANAN BURSA KERJA KHUSUS & ALUR PENYALURAN */}
        <section id="alur-bkk" className="bg-arch-grid relative py-12 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="bkk-reveal">
              <p className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#0369A1] uppercase sm:text-[12px]">
                01 · LAYANAN BURSA KERJA KHUSUS
              </p>
              <h2 className="mt-2 text-[23px] leading-[1.2] font-black tracking-[-0.025em] text-[#091322] sm:text-[34px]">
                Dari Kelas XII Menuju Penempatan Kerja Industri
              </h2>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 sm:mt-9 lg:grid-cols-12 lg:gap-10">
              {/* Left Solar Featured Card */}
              <div
                className="bkk-reveal bg-diag-hatch-light relative flex flex-col justify-between overflow-hidden rounded-[18px] p-6 text-white sm:rounded-[20px] sm:p-8 lg:col-span-4"
                style={{
                  background: "linear-gradient(135deg, #FF6B24 0%, #E84A0C 100%)",
                }}
              >
                <div>
                  <p className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#FFE4D4] uppercase sm:text-[11px]">
                    SKEMA BMW · TERPADU BKK
                  </p>
                  <p className="mt-4 text-[18px] leading-[1.42] font-black sm:text-[22px]">
                    Pendampingan karier terstruktur untuk lulusan siap kerja,
                    lanjut kuliah vokasi, maupun wirausaha mandiri.
                  </p>
                </div>
                <p className="mt-6 text-[12.5px] leading-[1.6] text-[#FFE4D4] sm:text-[13.5px]">
                  Seluruh lowongan mitra melalui verifikasi resmi Bidang Humas
                  &amp; BKK agar aman dan bebas pungutan liar.
                </p>
              </div>

              {/* Right 4-Step Pipeline Ledger */}
              <div className="bkk-reveal divide-y divide-[#D0E4F5] border-y border-[#B0CFE9] lg:col-span-8">
                {BKK_PIPELINE_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="flex items-start gap-4 py-4 sm:gap-6 sm:py-5"
                  >
                    <span className="shrink-0 font-mono text-[12.5px] font-bold text-[#0369A1] sm:text-[13.5px]">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-bold text-[#091322] sm:text-[17px]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-[12.5px] leading-[1.6] text-[#4B5563] sm:text-[14px]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. 02 REKRUTMEN MITRA DUDI & LAYANAN HRD */}
        <section id="rekrutmen-dudi" className="bg-white py-12 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="bkk-reveal flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#0369A1] uppercase sm:text-[12px]">
                  02 · AGENDA REKRUTMEN &amp; MITRA AKTIF
                </p>
                <h2 className="mt-1.5 text-[23px] font-black tracking-[-0.025em] text-[#091322] sm:text-[34px]">
                  Informasi Penyaluran Kerja Mitra DUDI
                </h2>
              </div>

              <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#6B7280] uppercase sm:text-[11.5px]">
                313 MITRA TERHUBUNG · RESMI &amp; GRATIS
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-8 sm:mt-9 lg:grid-cols-12 lg:items-start lg:gap-10">
              {/* Left 7-Col Rekrutmen Ledger */}
              <div className="bkk-reveal lg:col-span-7">
                <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#0369A1] uppercase">
                  BIDANG PENYALURAN &amp; KELOMPOK MITRA UTAMA
                </p>
                <div className="mt-3 divide-y divide-[#D0E4F5] border-y border-[#B0CFE9]">
                  {BKK_RECRUITMENT_TRACKS.map((track) => (
                    <div
                      key={track.cluster}
                      className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center sm:gap-4 sm:py-5"
                    >
                      <div>
                        <p className="font-mono text-[11px] font-bold tracking-[0.06em] text-[#0369A1] uppercase">
                          {track.cluster}
                        </p>
                        <h3 className="mt-1 text-[16px] font-bold text-[#091322] sm:text-[17.5px]">
                          {track.partners}
                        </h3>
                        <p className="mt-1 text-[13px] leading-[1.55] text-[#4B5563]">
                          {track.roles}
                        </p>
                      </div>

                      <span className="shrink-0 font-mono text-[11px] font-bold text-[#374151] uppercase sm:text-right">
                        {track.majors}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 5-Col Midnight Navy HRD Recruitment Box */}
              <div className="bkk-reveal rounded-[22px] bg-[#091322] p-6 text-white sm:p-8 lg:col-span-5">
                <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#38BDF8] uppercase">
                  {BKK_HRD_CONTACT.eyebrow}
                </p>
                <h3 className="mt-2 text-[20px] leading-[1.3] font-black text-white sm:text-[23px]">
                  {BKK_HRD_CONTACT.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.6] text-[#D1D5DB]">
                  {BKK_HRD_CONTACT.description}
                </p>

                <dl className="mt-6 divide-y divide-[#1E3454] border-y border-[#1E3454]">
                  <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <dt className="font-mono text-[10.5px] font-bold text-[#9CA3AF] uppercase">
                      Email BKK &amp; Humas
                    </dt>
                    <dd className="text-[13.5px] font-bold text-[#38BDF8]">
                      <a href={`mailto:${BKK_HRD_CONTACT.email}`} className="hover:underline">
                        {BKK_HRD_CONTACT.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <dt className="font-mono text-[10.5px] font-bold text-[#9CA3AF] uppercase">
                      Telepon Kantor
                    </dt>
                    <dd className="text-[13.5px] font-medium text-white">
                      {BKK_HRD_CONTACT.phone}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <dt className="font-mono text-[10.5px] font-bold text-[#9CA3AF] uppercase">
                      Fasilitas Seleksi
                    </dt>
                    <dd className="text-[13.5px] font-medium text-white">
                      {BKK_HRD_CONTACT.facilities}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <MagneticButton
                    onClick={() =>
                      openContact("Pengajuan Jadwal Rekrutmen Mitra DUDI — BKK")
                    }
                    className="solar-gradient-btn inline-flex h-[46px] items-center gap-3 rounded-full pr-1.5 pl-5 text-[13.5px] font-bold text-white"
                  >
                    <span>Ajukan Jadwal Rekrutmen</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#091322]/20">
                      <ArrowUpRight className="h-4 w-4 text-white" />
                    </span>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 03 TRACER STUDY ALUMNI (BMW — MIDNIGHT NAVY) */}
        <section
          id="tracer-study"
          className="relative overflow-hidden bg-[#091322] py-12 text-white sm:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-12 h-[420px] w-[480px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(56,189,248,0.2) 0%, rgba(9,19,34,0) 70%)",
            }}
          />

          <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="bkk-reveal flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#38BDF8] uppercase sm:text-[12px]">
                  03 · TRACER STUDY ALUMNI
                </p>
                <h2 className="mt-2 text-[23px] leading-[1.2] font-black tracking-[-0.025em] text-white sm:text-[34px]">
                  Pemetaan Jejak Lulusan (BMW)
                </h2>
              </div>

              <p className="max-w-[580px] text-[13.5px] leading-[1.6] text-[#9CA3AF] sm:text-[15px]">
                Penelusuran berkala status lulusan—Bekerja di industri (B),
                Melanjutkan studi (M), dan Wirausaha (W)—untuk evaluasi kurikulum
                sekolah.
              </p>
            </div>

            <div className="bkk-reveal mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
              {/* Left 3 BMW Pillar Cards */}
              <div className="space-y-3.5 lg:col-span-6">
                {BKK_BMW_PILLARS.map((pillar) => (
                  <div
                    key={pillar.code}
                    className="rounded-[16px] border border-[#233C61] bg-[#0F1D32] p-5 sm:px-6 sm:py-5"
                  >
                    <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#38BDF8] uppercase">
                      {pillar.eyebrow}
                    </p>
                    <h3 className="mt-1.5 text-[18px] font-bold text-white sm:text-[20px]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#9CA3AF]">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Right Tracer Study Portal Card */}
              <div className="flex flex-col justify-between rounded-[22px] border border-[#FF5A1F]/40 bg-[#132642] p-6 sm:p-8 lg:col-span-6">
                <div>
                  <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#38BDF8] uppercase">
                    PENDATAAN ALUMNI TERKINI
                  </p>
                  <h3 className="mt-2.5 text-[22px] font-black text-white sm:text-[25px]">
                    Isi Survei Tracer Study Alumni
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.6] text-[#D1D5DB] sm:text-[14.5px]">
                    Bagi alumni SMK Negeri 1 Adiwerna yang telah bekerja,
                    melanjutkan studi, atau berwirausaha, silakan perbarui data
                    penelusuran karier untuk pemetaan alumni dan akses info loker
                    BKK.
                  </p>

                  <dl className="mt-6 divide-y divide-[#233C61] border-y border-[#233C61]">
                    <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                      <dt className="font-mono text-[11px] font-bold text-[#9CA3AF] uppercase">
                        Sasaran Alumni
                      </dt>
                      <dd className="text-[13.5px] font-medium text-white">
                        Lulusan 1–3 Tahun Terakhir &amp; Lintas Angkatan
                      </dd>
                    </div>
                    <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                      <dt className="font-mono text-[11px] font-bold text-[#9CA3AF] uppercase">
                        Estimasi Waktu
                      </dt>
                      <dd className="text-[13.5px] font-bold text-[#38BDF8]">
                        ± 3 Menit · Terhubung Basis Data BKK
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-7">
                  <MagneticButton
                    onClick={() => setTracerOpen(true)}
                    className="solar-gradient-btn inline-flex h-[46px] items-center gap-3 rounded-full pr-1.5 pl-5 text-[13.5px] font-bold text-white"
                  >
                    <span>Isi Tracer Study Alumni</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#091322]/20">
                      <ArrowUpRight className="h-4 w-4 text-white" />
                    </span>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. PRE-FOOTER CTA */}
        <PreFooterCta
          sectionClassName="bg-white pt-8 pb-12 sm:pt-10 sm:pb-20"
          title="Rekrutmen Mitra & Konsultasi BKK"
          description="Hubungi tim Bursa Kerja Khusus SMKN 1 Adiwerna untuk penjadwalan rekrutmen perusahaan, lowongan alumni, atau pelaporan Tracer Study."
          primaryLabel="Hubungi Tim BKK"
          onPrimaryClick={() => openContact()}
          secondaryLabel="Mitra & Humas"
          secondaryHref="/bidang-adb/#humas"
        />

        <QuietFooter onOpenContact={openContact} />
      </main>

      {/* Interactive Tracer Study Alumni Modal */}
      {tracerOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tracer-modal-title"
        >
          <div
            onClick={closeTracer}
            className="fixed inset-0 bg-[#091322]/65 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-lg rounded-3xl border border-[#C5DFF5] bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#0369A1] uppercase">
                  Tracer Study Alumni · BKK
                </p>
                <h3
                  id="tracer-modal-title"
                  className="mt-1.5 text-[22px] font-bold tracking-[-0.02em] text-[#091322]"
                >
                  Pendataan Jejak Lulusan (BMW)
                </h3>
              </div>
              <button
                type="button"
                onClick={closeTracer}
                aria-label="Tutup survei Tracer Study"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#C5DFF5] text-[#4B5563] hover:bg-[#F0F7FE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {tracerSubmitted ? (
              <div className="mt-5 rounded-2xl border border-[#0284C7]/30 bg-[#F0F7FE] p-5 text-center">
                <CheckCircle2 className="mx-auto h-7 w-7 text-[#0369A1]" />
                <p className="mt-2.5 text-[15px] font-bold text-[#091322]">
                  Data Tracer Study Tercatat
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4B5563]">
                  Terima kasih,{" "}
                  <span className="font-semibold text-[#091322]">{alumniName}</span>{" "}
                  (Lulusan {majorCode} {gradYear}). Status{" "}
                  <span className="font-semibold text-[#0369A1]">{bmwStatus}</span>
                  {destination ? ` di ${destination}` : ""} telah disiapkan untuk
                  pembaruan basis data BKK SMKN 1 Adiwerna.
                </p>
                <button
                  type="button"
                  onClick={closeTracer}
                  className="solar-gradient-btn mt-4 cursor-pointer rounded-full px-6 py-2 text-[13.5px] font-semibold text-white"
                >
                  Selesai
                </button>
              </div>
            ) : (
              <form onSubmit={handleTracerSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="tracer-name"
                    className="block text-[12.5px] font-semibold text-[#091322]"
                  >
                    Nama Lengkap Alumni
                  </label>
                  <input
                    id="tracer-name"
                    type="text"
                    required
                    value={alumniName}
                    onChange={(e) => setAlumniName(e.target.value)}
                    placeholder="Nama lengkap sesuai ijazah"
                    className="mt-1.5 w-full rounded-xl border border-[#B0CFE9] bg-[#F0F7FE] px-3.5 py-2.5 text-[13.5px] text-[#091322] outline-none focus:border-[#0284C7] focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="tracer-major"
                      className="block text-[12.5px] font-semibold text-[#091322]"
                    >
                      Program Keahlian
                    </label>
                    <select
                      id="tracer-major"
                      value={majorCode}
                      onChange={(e) => setMajorCode(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#B0CFE9] bg-[#F0F7FE] px-3 py-2.5 text-[13.5px] text-[#091322] outline-none focus:border-[#0284C7] focus:bg-white"
                    >
                      {MAJORS.map((m) => (
                        <option key={m.code} value={m.code}>
                          {m.code}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="tracer-year"
                      className="block text-[12.5px] font-semibold text-[#091322]"
                    >
                      Tahun Lulus
                    </label>
                    <input
                      id="tracer-year"
                      type="text"
                      required
                      value={gradYear}
                      onChange={(e) => setGradYear(e.target.value)}
                      placeholder="2025"
                      className="mt-1.5 w-full rounded-xl border border-[#B0CFE9] bg-[#F0F7FE] px-3.5 py-2.5 text-[13.5px] text-[#091322] outline-none focus:border-[#0284C7] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-[12.5px] font-semibold text-[#091322]">
                    Status Saat Ini (BMW)
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {(["Bekerja", "Melanjutkan Studi", "Wirausaha"] as const).map(
                      (status) => {
                        const selected = bmwStatus === status;
                        return (
                          <button
                            key={status}
                            type="button"
                            onClick={() => setBmwStatus(status)}
                            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                              selected
                                ? "bg-[#091322] text-white"
                                : "border border-[#B0CFE9] bg-[#F0F7FE] text-[#374151] hover:border-[#0369A1]"
                            }`}
                          >
                            {status}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="tracer-dest"
                    className="block text-[12.5px] font-semibold text-[#091322]"
                  >
                    Nama Perusahaan / Kampus / Bidang Usaha
                  </label>
                  <input
                    id="tracer-dest"
                    type="text"
                    required
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Contoh: PT Komatsu Indonesia / Politeknik / Bengkel Las"
                    className="mt-1.5 w-full rounded-xl border border-[#B0CFE9] bg-[#F0F7FE] px-3.5 py-2.5 text-[13.5px] text-[#091322] outline-none focus:border-[#0284C7] focus:bg-white"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={closeTracer}
                    className="cursor-pointer rounded-full border border-[#B0CFE9] px-5 py-2.5 text-[13.5px] font-semibold text-[#4B5563] hover:bg-[#F0F7FE]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="solar-gradient-btn inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold text-white"
                  >
                    <span>Kirim Data Alumni</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <ContactModal
        open={contactOpen}
        subject={contactSubject}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
