"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Download, Pause, Play } from "lucide-react";
import { LiquidGlassNav } from "@/components/layout/LiquidGlassNav";
import { QuietFooter } from "@/components/layout/QuietFooter";
import { ContactModal } from "@/components/ui/ContactModal";
import { SubpageHero } from "@/components/ui/SubpageHero";
import {
  HEADMASTER_MESSAGE,
  ORG_UNIT_LIST,
  ORG_WAKA_LIST,
  PROFIL_JUMP_LINKS,
  PROFIL_METRICS,
  SCHOOL_AWARDS,
  SCHOOL_IDENTITY_ROWS,
  SCHOOL_MEDIA,
  SCHOOL_MISSIONS,
  SCHOOL_VISION,
  STAFF_DIRECTORY,
} from "@/data/school";
import { useSubpageMotion } from "@/hooks/useSubpageMotion";
import { smoothScrollToSection } from "@/components/layout/SmoothScrollProvider";

function formatClock(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(sec % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

export function ProfilClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [activeJump, setActiveJump] = useState<string>("tentang-kami");
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState("Kontak Kami — SMK Negeri 1 Adiwerna");

  // Real HTML5 audio state for /audio/mars-smk-nasional.mp3
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState<number>(SCHOOL_MEDIA.marsDurationSeconds);

  useSubpageMotion(rootRef, { prefix: "profil" });

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || duration <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * duration;
    setCurrentTime(audio.currentTime);
  };

  const handleJump = (id: string) => {
    setActiveJump(id);
    smoothScrollToSection(`#${id}`);
  };

  const openContact = (subject?: string) => {
    setContactSubject(subject ?? "Kontak Kami — SMK Negeri 1 Adiwerna");
    setContactOpen(true);
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div ref={rootRef} className="relative min-h-screen overflow-x-clip bg-[#F0F7FE]">
      <LiquidGlassNav activeSection="profil" onOpenContact={openContact} />

      <main className="relative overflow-x-clip">
        {/* 1. COMPACT SUB-PAGE HERO WITH PARALLAX SCROLLING */}
        <SubpageHero
          prefix="profil"
          imageSrc="/images/hero-smkn1adw.jpg"
          imageAlt="Kampus SMK Negeri 1 Adiwerna Kabupaten Tegal"
          minHeightClass="min-h-[410px] pt-28 pb-12 sm:min-h-[490px] sm:pt-36 sm:pb-14"
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Profil Sekolah" },
          ]}
          title="Profil SMK Negeri 1 Adiwerna"
          titleClassName="mt-2.5 text-[28px] leading-[1.14] font-black tracking-[-0.03em] text-white sm:mt-3 sm:text-[52px] sm:leading-[1.12]"
          description="Berdiri sejak tahun 1978 di pusat kawasan industri Kabupaten Tegal, menyelenggarakan pendidikan vokasi berbasis Teaching Factory dan sekolah konservasi ASEAN Eco School."
        >
          {/* Horizontal Jump Rail */}
          <div
            role="navigation"
            aria-label="Navigasi bagian profil sekolah"
            className="profil-hero-reveal mt-6 flex flex-wrap gap-1.5 sm:mt-8 sm:gap-2"
          >
            {PROFIL_JUMP_LINKS.map((item) => {
              const isActive = activeJump === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJump(item.id)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-[11.5px] font-medium transition-all sm:px-4 sm:py-2 sm:text-[13px] ${
                    isActive
                      ? "bg-[#FF5A1F] font-bold text-white shadow-[0_6px_18px_rgba(255,90,31,0.35)]"
                      : "border border-white/20 bg-white/8 text-[#E5E7EB] hover:bg-white/15"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </SubpageHero>

        {/* 2. 01 TENTANG KAMI, 02 IDENTITAS SEKOLAH & VIDEO PROFIL RESMI */}
        <section
          id="tentang-kami"
          className="bg-arch-grid relative py-12 sm:py-20"
        >
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: 01 Tentang Kami */}
              <div className="profil-reveal lg:col-span-7">
                <p className="text-[11.5px] font-bold tracking-[0.06em] text-[#0369A1] sm:text-[13px]">
                  01 · TENTANG KAMI
                </p>
                <h2 className="mt-2 text-[23px] leading-[1.2] font-black tracking-[-0.025em] text-[#091322] sm:text-[34px]">
                  Pusat Pendidikan Vokasi &amp;
                  <span className="block">Sekolah Konservasi Hijau.</span>
                </h2>
                <p className="mt-4 max-w-[630px] text-[13.5px] leading-[1.68] text-[#4B5563] sm:text-[15.5px]">
                  Dikenal sebagai “STM ADB” sejak berdiri tahun 1978, SMK Negeri 1 Adiwerna
                  tumbuh di pusat industri logam Kabupaten Tegal. Kampus utama seluas ± 5
                  hektar dikelola dengan komposisi 70% fasilitas akademik, kelas industri,
                  dan Teaching Factory, serta sepertiga kawasan sebagai zona konservasi
                  hijau dengan dua kolam ekosistem buatan.
                </p>

                <div className="mt-7 grid grid-cols-3 gap-2.5 border-t border-[#B0CFE9] pt-5 sm:mt-9 sm:gap-6 sm:pt-6">
                  {PROFIL_METRICS.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-[#C5DFF5] bg-white p-3 sm:rounded-none sm:border-0 sm:border-r sm:border-[#C5DFF5] sm:bg-transparent sm:p-0 sm:pr-4 sm:last:border-r-0"
                    >
                      <p
                        className={`text-[20px] leading-none font-black sm:text-[30px] ${
                          item.highlight ? "text-[#FF5A1F]" : "text-[#091322]"
                        }`}
                      >
                        {item.value}
                      </p>
                      <p className="mt-1.5 text-[10.5px] font-medium text-[#6B7280] sm:text-[13px]">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: 02 Identitas Sekolah Card */}
              <div
                id="identitas-sekolah"
                className="profil-reveal rounded-[18px] border border-[#C5DFF5] bg-white p-5 sm:rounded-[22px] sm:p-7 lg:col-span-5"
              >
                <p className="text-[11px] font-bold tracking-[0.06em] text-[#0369A1] sm:text-[12px]">
                  02 · IDENTITAS SEKOLAH
                </p>
                <h3 className="mt-1.5 text-[18px] font-bold text-[#091322] sm:text-[22px]">
                  Identitas Satuan Pendidikan
                </h3>

                <dl className="mt-5 divide-y divide-[#E1EEF9] border-t border-[#C5DFF5]">
                  {SCHOOL_IDENTITY_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 sm:py-3.5"
                    >
                      <dt className="shrink-0 text-[12px] font-medium text-[#6B7280] sm:text-[13px]">
                        {row.label}
                      </dt>
                      <dd
                        className={`text-[13px] sm:text-right sm:text-[14px] ${
                          row.highlight
                            ? "font-bold text-[#0369A1]"
                            : "font-semibold text-[#091322]"
                        }`}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Video Profil Sekolah Card */}
            <div className="profil-reveal mt-10 overflow-hidden rounded-[20px] border border-[#C5DFF5] bg-white p-2.5 sm:mt-14 sm:rounded-[24px] sm:p-3">
              <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-8">
                <div className="overflow-hidden rounded-[14px] bg-[#091322] sm:rounded-[16px] lg:col-span-8">
                  <video
                    controls
                    preload="metadata"
                    playsInline
                    poster={SCHOOL_MEDIA.profileVideoPoster}
                    className="aspect-video w-full bg-[#091322] object-cover"
                  >
                    <source src={SCHOOL_MEDIA.profileVideoSrc} type="video/mp4" />
                    Browser Anda tidak mendukung pemutaran video HTML5.
                  </video>
                </div>

                <div className="px-2 pb-2 lg:col-span-4 lg:pr-5">
                  <p className="text-[11px] font-bold tracking-[0.08em] text-[#0369A1] uppercase sm:text-[12px]">
                    Dokumentasi Video Profil
                  </p>
                  <h3 className="mt-2 text-[19px] leading-snug font-black text-[#091322] sm:text-[24px]">
                    {SCHOOL_MEDIA.profileVideoTitle}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-[1.65] text-[#4B5563] sm:text-[14.5px]">
                    Tayangan resmi gambaran lingkungan kampus hijau, fasilitas bengkel
                    praktik kejuruan, serta pembiasaan sekolah sehat di SMK Negeri 1
                    Adiwerna.
                  </p>
                  <p className="mt-4 text-[12px] font-medium text-[#6B7280]">
                    Produksi: {SCHOOL_MEDIA.profileVideoChannel}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 03 VISI & MISI SEKOLAH */}
        <section id="visi-misi" className="bg-white py-12 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="profil-reveal">
              <p className="text-[11.5px] font-bold tracking-[0.06em] text-[#0369A1] sm:text-[13px]">
                03 · VISI &amp; MISI SEKOLAH
              </p>
              <h2 className="mt-1.5 text-[23px] font-black tracking-[-0.025em] text-[#091322] sm:text-[36px]">
                Arah Pendidikan &amp; Budaya Sekolah
              </h2>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-9 sm:gap-6 lg:grid-cols-12">
              <div
                className="profil-reveal bg-diag-hatch-light relative overflow-hidden rounded-[18px] p-6 text-white sm:rounded-[22px] sm:p-8 lg:col-span-5"
                style={{
                  background: "linear-gradient(135deg, #FF6B24 0%, #E84A0C 100%)",
                }}
              >
                <p className="text-[11px] font-bold tracking-[0.08em] text-[#FFE4D4] uppercase sm:text-[12px]">
                  Visi SMK Negeri 1 Adiwerna
                </p>
                <blockquote className="mt-4 text-[16px] leading-[1.52] font-bold sm:text-[21px] sm:leading-[1.5]">
                  {SCHOOL_VISION}
                </blockquote>
              </div>

              <div className="profil-reveal grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                {SCHOOL_MISSIONS.map((mission) => (
                  <div
                    key={mission.num}
                    className="flex items-start gap-3.5 rounded-[14px] border border-[#C5DFF5] bg-[#F0F7FE] p-4 sm:p-5"
                  >
                    <span className="shrink-0 text-[12.5px] font-bold text-[#0369A1] sm:text-[13px]">
                      {mission.num}
                    </span>
                    <p className="text-[12.5px] leading-[1.55] font-medium text-[#1F2937] sm:text-[13.5px]">
                      {mission.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. 04 SAMBUTAN KEPALA SEKOLAH (OBSIDIAN + CROPPED PAK JOKO PHOTO) */}
        <section
          id="sambutan"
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
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="profil-reveal lg:col-span-5">
                <div className="overflow-hidden rounded-[20px] border border-[#233C61] bg-[#0F1D32] p-2.5 sm:rounded-[22px]">
                  <div className="relative h-[185px] w-full overflow-hidden rounded-[14px] bg-[#091322] sm:h-[228px]">
                    <Image
                      src={HEADMASTER_MESSAGE.photo}
                      alt={HEADMASTER_MESSAGE.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="px-3.5 pt-4 pb-2 sm:px-4">
                    <p className="text-[16px] font-bold text-white sm:text-[18px]">
                      {HEADMASTER_MESSAGE.name}
                    </p>
                    <p className="mt-1 text-[12px] font-medium text-[#38BDF8] sm:text-[13px]">
                      {HEADMASTER_MESSAGE.role}
                    </p>
                  </div>
                </div>
              </div>

              <div className="profil-reveal lg:col-span-7">
                <p className="text-[11.5px] font-bold tracking-[0.06em] text-[#38BDF8] sm:text-[13px]">
                  04 · SAMBUTAN KEPALA SEKOLAH
                </p>
                <h2 className="mt-2 text-[22px] leading-[1.24] font-black tracking-[-0.025em] text-white sm:text-[34px] sm:leading-[1.2]">
                  {HEADMASTER_MESSAGE.heading}
                </h2>
                <p className="mt-4 text-[13.5px] leading-[1.68] text-[#D1D5DB] sm:text-[15.5px]">
                  {HEADMASTER_MESSAGE.body}
                </p>
                <div className="mt-7 border-t border-[#1E3454] pt-4">
                  <p className="text-[12px] font-medium text-[#9CA3AF] sm:text-[13px]">
                    {HEADMASTER_MESSAGE.footerNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 05 STRUKTUR ORGANISASI — CONNECTED ARCHITECTURAL TREE (NO AI CARD SLOP) */}
        <section
          id="struktur-organisasi"
          className="bg-arch-grid relative py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="profil-reveal flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#0369A1] uppercase sm:text-[12px]">
                  05 · STRUKTUR ORGANISASI
                </p>
                <h2 className="mt-1.5 text-[24px] font-black tracking-[-0.03em] text-[#091322] sm:text-[36px]">
                  Tata Kelola Pimpinan &amp; Unit Kerja Sekolah
                </h2>
              </div>
              <p className="max-w-sm text-[13px] leading-relaxed text-[#6B7280] sm:text-[14px]">
                Garis komando dan koordinasi antara pimpinan satuan pendidikan, wakil kepala bidang, dan pelaksana teknis.
              </p>
            </div>

            {/* Desktop & Mobile Connected Architectural Org Schematic */}
            <div className="profil-reveal mt-10 sm:mt-14">
              {/* Tier 1: Komite — Kepala Sekolah (Center Anchor) — Kepala TU */}
              <div className="relative flex flex-col items-stretch gap-5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-0">
                {/* Left Peer: Komite Sekolah */}
                <div className="order-2 flex items-center lg:order-1 lg:justify-end">
                  <div className="w-full border-l-2 border-[#B0CFE9] py-2 pl-4 lg:w-auto lg:border-l-0 lg:border-r lg:border-[#A8CBE8] lg:py-3 lg:pr-7 lg:pl-0 lg:text-right">
                    <p className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#6B7280] uppercase">
                      Mitra Pertimbangan
                    </p>
                    <p className="mt-1 text-[16px] font-bold text-[#091322] sm:text-[17px]">
                      Komite Sekolah
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[#6B7280]">
                      Dukungan &amp; pengawasan mutu layanan pendidikan
                    </p>
                  </div>
                  <div
                    aria-hidden="true"
                    className="hidden h-px w-12 border-t border-dashed border-[#9CA3AF] lg:block"
                  />
                </div>

                {/* Center Primary Node: Kepala Sekolah */}
                <div className="relative order-1 lg:order-2">
                  <div className="border-l-4 border-[#FF5A1F] bg-[#091322] px-6 py-5 text-white shadow-[0_18px_40px_-14px_rgba(9,19,34,0.35)] sm:px-8 sm:py-6 lg:min-w-[320px]">
                    <p className="font-mono text-[10.5px] font-bold tracking-[0.12em] text-[#38BDF8] uppercase">
                      Pimpinan Satuan Pendidikan
                    </p>
                    <p className="mt-1.5 text-[18px] font-black tracking-[-0.015em] text-white sm:text-[20px]">
                      {HEADMASTER_MESSAGE.name}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[#9CA3AF]">
                      Kepala SMK Negeri 1 Adiwerna
                    </p>
                  </div>
                  {/* Vertical Stem dropping to Tier 2 (Desktop) */}
                  <div
                    aria-hidden="true"
                    className="mx-auto hidden h-10 w-px bg-[#9CA3AF] lg:block"
                  />
                </div>

                {/* Right Peer: Kepala Tata Usaha */}
                <div className="order-3 flex items-center">
                  <div
                    aria-hidden="true"
                    className="hidden h-px w-12 border-t border-dashed border-[#9CA3AF] lg:block"
                  />
                  <div className="w-full border-l-2 border-[#B0CFE9] py-2 pl-4 lg:w-auto lg:border-l lg:border-[#A8CBE8] lg:py-3 lg:pl-7">
                    <p className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#6B7280] uppercase">
                      Kesekretariatan
                    </p>
                    <p className="mt-1 text-[16px] font-bold text-[#091322] sm:text-[17px]">
                      Kepala Tata Usaha
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[#6B7280]">
                      Administrasi, kepegawaian &amp; ketatausahaan
                    </p>
                  </div>
                </div>
              </div>

              {/* Tier 2: Horizontal Spine + 4 Borderless Editorial Columns (Wakil Kepala Bidang) */}
              <div className="relative mt-6 lg:mt-0">
                {/* Horizontal Spine Connecting 4 Columns (Desktop) */}
                <div
                  aria-hidden="true"
                  className="mx-auto hidden h-px w-[75%] bg-[#9CA3AF] lg:block"
                />

                <div className="grid grid-cols-1 border-l-2 border-[#0284C7] pl-4 sm:grid-cols-2 sm:border-l-0 sm:pl-0 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#B0CFE9]">
                  {ORG_WAKA_LIST.map((waka, idx) => (
                    <div
                      key={waka.title}
                      className="relative border-b border-[#C5DFF5] py-4 sm:border-b-0 sm:px-5 sm:py-6 lg:pt-8 lg:pb-6"
                    >
                      {/* Vertical drop stem from horizontal spine (Desktop) */}
                      <span
                        aria-hidden="true"
                        className="absolute top-0 left-1/2 hidden h-5 w-px -translate-x-1/2 bg-[#9CA3AF] lg:block"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-[19px] left-1/2 hidden h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#0284C7] lg:block"
                      />

                      <p className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#0369A1]">
                        0{idx + 1} · WAKIL KEPALA
                      </p>
                      <h3 className="mt-1.5 text-[16px] font-bold text-[#091322] sm:text-[18px]">
                        {waka.title}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#4B5563] sm:text-[13.5px]">
                        {waka.subtitle}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tier 3: Borderless Operational Pelaksana Matrix */}
              <div className="mt-6 border-y border-[#A8CBE8] bg-white/65 sm:mt-8">
                <div className="grid grid-cols-1 divide-y divide-[#D0E4F5] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                  {ORG_UNIT_LIST.map((unit, idx) => (
                    <div key={unit.title} className="px-4 py-4 sm:px-6 sm:py-5">
                      <p className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#6B7280] uppercase">
                        Pelaksana {idx + 1}
                      </p>
                      <p className="mt-1 text-[14.5px] font-bold text-[#091322] sm:text-[16px]">
                        {unit.title}
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-[#4B5563] sm:text-[13px]">
                        {unit.subtitle}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. 06 PENGHARGAAN SEKOLAH & 07 PROFIL GURU & STAFF */}
        <section id="penghargaan" className="bg-white py-12 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="profil-reveal">
              <p className="text-[11.5px] font-bold tracking-[0.06em] text-[#0369A1] sm:text-[13px]">
                06 · PENGHARGAAN SEKOLAH
              </p>
              <h2 className="mt-1.5 text-[23px] font-black tracking-[-0.025em] text-[#091322] sm:text-[34px]">
                Apresiasi Mutu Vokasi &amp; Sekolah Hijau
              </h2>
            </div>

            <div className="profil-reveal mt-7 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {SCHOOL_AWARDS.map((award) => (
                <div
                  key={award.id}
                  className={`rounded-[16px] p-5 sm:rounded-[18px] sm:p-6 ${
                    award.featured
                      ? "bg-[#091322] text-white"
                      : "border border-[#C5DFF5] bg-[#F0F7FE] text-[#091322]"
                  }`}
                >
                  <p
                    className={`text-[11px] font-bold tracking-[0.06em] uppercase sm:text-[12px] ${
                      award.featured ? "text-[#38BDF8]" : "text-[#0369A1]"
                    }`}
                  >
                    {award.meta}
                  </p>
                  <h3 className="mt-2 text-[17px] font-bold sm:text-[20px]">
                    {award.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-[12.5px] leading-[1.6] sm:text-[13.5px] ${
                      award.featured ? "text-[#9CA3AF]" : "text-[#4B5563]"
                    }`}
                  >
                    {award.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="my-10 h-px w-full bg-[#C5DFF5] sm:my-14" />

            <div id="guru-staff" className="profil-reveal">
              <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-end">
                <div>
                  <p className="text-[11.5px] font-bold tracking-[0.06em] text-[#0369A1] sm:text-[13px]">
                    07 · PROFIL GURU &amp; STAFF
                  </p>
                  <h2 className="mt-1.5 text-[22px] font-black tracking-[-0.025em] text-[#091322] sm:text-[30px]">
                    Direktori Tenaga Pendidik &amp; Tata Usaha
                  </h2>
                </div>
                <p className="text-[12px] font-medium text-[#6B7280] sm:text-[14px]">
                  Tim Guru (Kejuruan &amp; Normatif Adaptif) · Tim Staff TU · 173 + 33
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
                {STAFF_DIRECTORY.map((item) => (
                  <div
                    key={item.code}
                    className="rounded-[12px] border border-[#C5DFF5] bg-[#F0F7FE] px-4 py-3.5 transition-colors hover:border-[#0284C7]/55 hover:bg-white sm:px-5 sm:py-4"
                  >
                    <p
                      className={`text-[11px] font-bold tracking-[0.06em] sm:text-[12px] ${
                        item.group === "Kejuruan" ? "text-[#0369A1]" : "text-[#4B5563]"
                      }`}
                    >
                      {item.code}
                    </p>
                    <p className="mt-1 text-[14px] font-bold text-[#091322] sm:text-[15px]">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. 08 KARYA LAGU SEKOLAH (REAL MP3 PLAYER) */}
        <section id="karya-lagu" className="bg-white pb-14 sm:pb-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="profil-reveal relative overflow-hidden rounded-[22px] bg-[#091322] p-6 text-white sm:rounded-[28px] sm:p-12 lg:p-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-12 h-[380px] w-[440px] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(9,19,34,0) 70%)",
                }}
              />

              <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-6">
                  <p className="text-[11px] font-bold tracking-[0.06em] text-[#38BDF8] sm:text-[12px]">
                    08 · KARYA LAGU SEKOLAH
                  </p>
                  <h2 className="mt-2 text-[22px] font-black tracking-[-0.025em] text-white sm:text-[30px]">
                    Mars &amp; Hymne SMK Negeri 1 Adiwerna
                  </h2>
                  <p className="mt-3 max-w-[540px] text-[13px] leading-[1.65] text-[#D1D5DB] sm:text-[15px]">
                    Dengarkan audio resmi Mars SMK Nasional (“SMK Bisa, SMK Hebat”) yang
                    mengiringi kegiatan upacara dan semangat vokasi sivitas akademika
                    SMK Negeri 1 Adiwerna.
                  </p>
                </div>

                {/* Real HTML5 Audio Player Card */}
                <div className="rounded-[16px] border border-[#233C61] bg-[#132642] p-5 sm:rounded-[18px] sm:p-6 lg:col-span-6">
                  <audio
                    ref={audioRef}
                    src={SCHOOL_MEDIA.marsAudioSrc}
                    preload="metadata"
                    onLoadedMetadata={(e) => {
                      const d = e.currentTarget.duration;
                      if (Number.isFinite(d) && d > 0) setDuration(d);
                    }}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                    onEnded={() => setIsPlaying(false)}
                    onPause={() => setIsPlaying(false)}
                    onPlay={() => setIsPlaying(true)}
                  />

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? "Jeda pemutaran MP3" : "Putar Mars SMK Nasional MP3"}
                        className="solar-gradient-btn flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-white"
                      >
                        {isPlaying ? (
                          <Pause className="h-4.5 w-4.5 fill-white" />
                        ) : (
                          <Play className="ml-0.5 h-4.5 w-4.5 fill-white" />
                        )}
                      </button>
                      <div>
                        <p className="text-[14px] font-bold text-white sm:text-[15.5px]">
                          {SCHOOL_MEDIA.marsTitle}
                        </p>
                        <p className="mt-0.5 text-[11.5px] text-[#9CA3AF] sm:text-[12.5px]">
                          {SCHOOL_MEDIA.marsArtist}
                        </p>
                      </div>
                    </div>

                    <a
                      href={SCHOOL_MEDIA.marsAudioSrc}
                      download="Mars-SMK-Nasional.mp3"
                      title="Unduh file MP3"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#233C61] bg-[#162B47] text-[#D1D5DB] transition-colors hover:border-[#38BDF8] hover:text-white"
                      aria-label="Unduh MP3 Mars SMK Nasional"
                    >
                      <Download className="h-4 w-4" />
                    </a>
                  </div>

                  {/* Interactive Scrubbing Bar */}
                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label="Progres pemutaran lagu"
                    aria-valuemin={0}
                    aria-valuemax={Math.round(duration)}
                    aria-valuenow={Math.round(currentTime)}
                    onClick={handleSeek}
                    className="mt-5 cursor-pointer py-1.5"
                  >
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#233C61]">
                      <div
                        className="h-full rounded-full bg-[#FF5A1F] transition-all duration-150"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[11.5px] font-medium text-[#9CA3AF]">
                    <span>{formatClock(currentTime)}</span>
                    <span>{formatClock(duration)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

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
