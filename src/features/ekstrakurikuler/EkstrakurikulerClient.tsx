"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { LiquidGlassNav } from "@/components/layout/LiquidGlassNav";
import { QuietFooter } from "@/components/layout/QuietFooter";
import { ContactModal } from "@/components/ui/ContactModal";
import { PreFooterCta } from "@/components/ui/PreFooterCta";
import { SubpageHero } from "@/components/ui/SubpageHero";
import {
  EKSKUL_ACHIEVEMENTS,
  EKSKUL_CLUSTERS,
  EKSKUL_DIRECTORY,
  EKSKUL_HIGHLIGHT_ROWS,
  type EkskulCluster,
} from "@/data/school";
import { useSubpageMotion } from "@/hooks/useSubpageMotion";
import { smoothScrollToSection } from "@/components/layout/SmoothScrollProvider";

export function EkstrakurikulerClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const directoryRef = useRef<HTMLDivElement>(null);
  const [activeCluster, setActiveCluster] = useState<EkskulCluster>("Semua");
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState(
    "Pembinaan Ekstrakurikuler & OSIS — SMK Negeri 1 Adiwerna"
  );

  useSubpageMotion(rootRef, { prefix: "ekskul" });

  const visibleUnits = useMemo(() => {
    if (activeCluster === "Semua") return EKSKUL_DIRECTORY;
    return EKSKUL_DIRECTORY.filter((item) => item.cluster === activeCluster);
  }, [activeCluster]);

  const handleSelectCluster = (cluster: EkskulCluster) => {
    setActiveCluster(cluster);
    window.requestAnimationFrame(() => {
      if (directoryRef.current) {
        gsap.fromTo(
          directoryRef.current.querySelectorAll(".ekskul-dir-row"),
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.36, stagger: 0.04, ease: "power3.out" }
        );
      }
      smoothScrollToSection("#direktori-ekskul");
    });
  };

  const openContact = (subject?: string) => {
    setContactSubject(
      subject ?? "Pembinaan Ekstrakurikuler & OSIS — SMK Negeri 1 Adiwerna"
    );
    setContactOpen(true);
  };

  return (
    <div ref={rootRef} className="relative min-h-screen overflow-x-clip bg-[#F0F7FE]">
      <LiquidGlassNav activeSection="ekstrakurikuler" onOpenContact={openContact} />

      <main className="relative overflow-x-clip">
        {/* 1. COMPACT HERO + 5-CLUSTER FILTER RAIL */}
        <SubpageHero
          prefix="ekskul"
          imageSrc="/images/news-bakti.jpg"
          imageAlt="Kegiatan Ekstrakurikuler dan Bakti Sosial SMK Negeri 1 Adiwerna"
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Bidang Kesiswaan", href: "/bidang-adb/#kesiswaan" },
            { label: "Ekstrakurikuler & Organisasi" },
          ]}
          title={
            <>
              Organisasi Siswa &amp;
              <span className="block">Ekstrakurikuler Aktif</span>
            </>
          }
          description="Wadah pembinaan karakter, kepemimpinan, kepedulian sosial, riset inovasi, serta prestasi seni dan olahraga pelajar di bawah koordinasi Bidang Kesiswaan & OSIS."
        >
          {/* Interactive Cluster Filter Rail */}
          <div
            role="tablist"
            aria-label="Filter Rumpun Ekstrakurikuler"
            className="ekskul-hero-reveal mt-6 flex flex-wrap gap-1.5 sm:mt-8 sm:gap-2"
          >
            {EKSKUL_CLUSTERS.map((cluster) => {
              const isActive = activeCluster === cluster;
              const label =
                cluster === "Semua"
                  ? `SEMUA UNIT (${EKSKUL_DIRECTORY.length})`
                  : cluster.toUpperCase();
              return (
                <button
                  key={cluster}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCluster(cluster)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold transition-all sm:px-4 sm:py-2 sm:text-[12px] ${
                    isActive
                      ? "bg-[#FF5A1F] text-white shadow-[0_6px_18px_rgba(255,90,31,0.35)]"
                      : "border border-white/20 bg-white/8 text-[#D1D5DB] hover:bg-white/15"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </SubpageHero>

        {/* 2. 01 ORGANISASI SISWA & EKOSISTEM PEMBINAAN */}
        <section className="bg-arch-grid relative py-12 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="ekskul-reveal">
              <p className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#0369A1] uppercase sm:text-[12px]">
                01 · ORGANISASI SISWA &amp; PEMBINAAN
              </p>
              <h2 className="mt-2 text-[23px] leading-[1.2] font-black tracking-[-0.025em] text-[#091322] sm:text-[34px]">
                OSIS (OSSAKA) &amp; Ekosistem Pembinaan Pelajar
              </h2>
            </div>

            <div className="mt-7 grid grid-cols-1 items-start gap-8 sm:mt-9 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Double-Bezel Activity Photo Showcase */}
              <div className="ekskul-reveal lg:col-span-5">
                <div className="overflow-hidden rounded-[18px] border border-[#C5DFF5] bg-white p-2.5 sm:rounded-[22px]">
                  <div className="relative h-[200px] w-full overflow-hidden rounded-[12px] bg-[#091322] sm:h-[236px] sm:rounded-[14px]">
                    <Image
                      src="/images/news-bakti.jpg"
                      alt="Aksi Sosial PMR dan Bakti Sosial SMK Negeri 1 Adiwerna"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="px-3 pt-4 pb-2 sm:px-4">
                    <h3 className="text-[15.5px] font-bold text-[#091322] sm:text-[17px]">
                      Aksi Sosial PMR &amp; Pembinaan Karakter Pelajar
                    </h3>
                    <p className="mt-1 text-[12.5px] text-[#6B7280] sm:text-[13.5px]">
                      Kegiatan donor darah PMI, bakti sosial &amp; latihan rutin
                      setiap pekan di kampus.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Borderless Organisasi & Pembinaan Ledger */}
              <dl className="ekskul-reveal divide-y divide-[#D0E4F5] border-y border-[#B0CFE9] lg:col-span-7">
                {EKSKUL_HIGHLIGHT_ROWS.map((row) => (
                  <div
                    key={row.key}
                    className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-start sm:gap-4 sm:py-5"
                  >
                    <dt className="font-mono text-[11px] font-bold tracking-[0.06em] text-[#0369A1] uppercase sm:col-span-4 sm:pt-0.5">
                      {row.key}
                    </dt>
                    <dd className="sm:col-span-8">
                      <p className="text-[15px] font-bold text-[#091322] sm:text-[16px]">
                        {row.title}
                      </p>
                      <p className="mt-1 text-[13px] leading-[1.6] text-[#4B5563]">
                        {row.description}
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 3. 02 DIREKTORI 7 RUMPUN EKSTRAKURIKULER AKTIF */}
        <section id="direktori-ekskul" className="bg-white py-12 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="ekskul-reveal flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#0369A1] uppercase sm:text-[12px]">
                  02 · DIREKTORI EKSTRAKURIKULER AKTIF
                </p>
                <h2 className="mt-1.5 text-[23px] font-black tracking-[-0.025em] text-[#091322] sm:text-[34px]">
                  Tujuh Rumpun Ekstrakurikuler Sekolah
                </h2>
              </div>

              <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#6B7280] uppercase sm:text-[11.5px]">
                {visibleUnits.length} UNIT{" "}
                {activeCluster === "Semua" ? "AKTIF" : `· ${activeCluster}`} · BIDANG
                KESISWAAN
              </p>
            </div>

            <div
              ref={directoryRef}
              className="mt-7 divide-y divide-[#D0E4F5] border-y border-[#B0CFE9] sm:mt-10"
            >
              {visibleUnits.map((unit) => (
                <div
                  key={unit.num}
                  className="ekskul-dir-row grid grid-cols-1 gap-2 py-4 transition-colors hover:bg-[#F0F7FE]/65 sm:px-3 sm:py-5 md:grid-cols-12 md:items-center md:gap-6"
                >
                  <div className="flex items-center gap-4 md:col-span-4">
                    <span className="w-8 shrink-0 font-mono text-[13.5px] font-bold text-[#0369A1] sm:text-[14px]">
                      {unit.num}
                    </span>
                    <div>
                      <h3 className="text-[16px] font-bold text-[#091322] sm:text-[18px]">
                        {unit.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-[10.5px] font-semibold text-[#6B7280] uppercase md:hidden">
                        {unit.schedule}
                      </p>
                    </div>
                  </div>

                  <p className="text-[13.5px] leading-[1.6] text-[#4B5563] sm:text-[14px] md:col-span-6">
                    {unit.description}
                  </p>

                  <p className="hidden font-mono text-[12px] font-bold text-[#374151] uppercase md:col-span-2 md:block md:text-right">
                    {unit.schedule}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. 03 JEJAK PRESTASI & AKSI NYATA (MIDNIGHT NAVY) */}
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
            <div className="ekskul-reveal">
              <p className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#38BDF8] uppercase sm:text-[12px]">
                03 · JEJAK PRESTASI &amp; AKSI NYATA
              </p>
              <h2 className="mt-2 text-[23px] leading-[1.2] font-black tracking-[-0.025em] text-white sm:text-[34px]">
                Kontribusi Siswa di Tingkat Daerah hingga Nasional
              </h2>
            </div>

            <div className="ekskul-reveal mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
              {EKSKUL_ACHIEVEMENTS.map((card) => (
                <div
                  key={card.id}
                  className={`flex flex-col justify-between rounded-[20px] border p-6 sm:p-7 ${
                    card.featured
                      ? "border-[#FF5A1F]/40 bg-[#132642]"
                      : "border-[#233C61] bg-[#0F1D32]"
                  }`}
                >
                  <div>
                    <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#38BDF8] uppercase">
                      {card.eyebrow}
                    </p>
                    <h3 className="mt-2.5 text-[18px] leading-snug font-bold text-white sm:text-[20px]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-[1.6] text-[#D1D5DB]">
                      {card.description}
                    </p>
                  </div>

                  <p
                    className={`mt-7 font-mono text-[11px] font-bold tracking-[0.06em] uppercase ${
                      card.featured ? "text-[#38BDF8]" : "text-[#E5E7EB]"
                    }`}
                  >
                    {card.footerTag}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. PRE-FOOTER CTA */}
        <PreFooterCta
          sectionClassName="bg-white pt-8 pb-12 sm:pt-10 sm:pb-20"
          title="Gabung & Kembangkan Potensimu"
          description="Informasi pendaftaran anggota baru ekstrakurikuler, jadwal latihan, maupun pengajuan pembinaan prestasi bidang kesiswaan."
          primaryLabel="Hubungi Kesiswaan"
          onPrimaryClick={() => openContact("Pendaftaran & Jadwal Ekstrakurikuler")}
          secondaryLabel="Bidang ADB"
          secondaryHref="/bidang-adb/"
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
