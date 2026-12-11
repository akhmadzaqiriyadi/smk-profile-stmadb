"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowUpRight,
  Eye,
  Flame,
  Search,
  TrendingUp,
} from "lucide-react";
import { LiquidGlassNav } from "@/components/layout/LiquidGlassNav";
import { QuietFooter } from "@/components/layout/QuietFooter";
import { ContactModal } from "@/components/ui/ContactModal";
import { PreFooterCta } from "@/components/ui/PreFooterCta";
import { MAJORS, NEWS_ITEMS, type NewsArticle } from "@/data/school";
import { useSubpageMotion } from "@/hooks/useSubpageMotion";
import { smoothScrollToTop } from "@/components/layout/SmoothScrollProvider";

const CATEGORY_TABS = [
  "Semua",
  "Prestasi Siswa",
  "Kelas Industri & DUDI",
  "Bidang Akademik",
  "Ekstrakurikuler & Sosial",
  "Publikasi Kampus",
] as const;

type SortMode = "terbaru" | "terpopuler";

function formatViews(n: number): string {
  return new Intl.NumberFormat("id-ID").format(n);
}

function findArticleById(id?: string | null): NewsArticle | null {
  if (!id) return null;
  return NEWS_ITEMS.find((n) => n.id.toLowerCase() === id.toLowerCase()) ?? null;
}

export function BeritaClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const swapRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();

  const paramArticleId = searchParams.get("artikel");
  const [selection, setSelection] = useState<{
    fromParam: string | null;
    articleId: string | null;
  } | null>(null);

  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("terbaru");
  const [viewDeltas, setViewDeltas] = useState<Record<string, number>>({});
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState(
    "Informasi Publikasi & Humas SMKN 1 Adiwerna"
  );

  useSubpageMotion(rootRef, { prefix: "berita", fgScrollY: -48 });

  const selectedArticleId =
    selection && selection.fromParam === paramArticleId
      ? selection.articleId
      : paramArticleId;

  const activeArticle = findArticleById(selectedArticleId);

  const enrichedArticles = useMemo(() => {
    return NEWS_ITEMS.map((item) => ({
      ...item,
      liveViews: item.views + (viewDeltas[item.id] ?? 0),
    }));
  }, [viewDeltas]);

  const mostViewedArticles = useMemo(() => {
    return [...enrichedArticles].sort((a, b) => b.liveViews - a.liveViews);
  }, [enrichedArticles]);

  const leadArticle = enrichedArticles[0];
  const topPopArticle = mostViewedArticles[0];

  const filteredArchive = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = enrichedArticles.filter((item) => {
      const catOk = activeCategory === "Semua" || item.category === activeCategory;
      const queryOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && queryOk;
    });

    if (sortMode === "terpopuler") {
      return [...list].sort((a, b) => b.liveViews - a.liveViews);
    }
    return [...list].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }, [enrichedArticles, activeCategory, searchQuery, sortMode]);

  const triggerSwapAnim = () => {
    requestAnimationFrame(() => {
      if (swapRef.current) {
        gsap.fromTo(
          swapRef.current.querySelectorAll(".berita-swap-anim"),
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.04, ease: "power3.out" }
        );
      }
    });
  };

  const openArticle = (id: string) => {
    setViewDeltas((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 0) + 1,
    }));
    setSelection({ fromParam: paramArticleId, articleId: id });
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("artikel", id);
      window.history.replaceState({}, "", url.toString());
    }
    smoothScrollToTop();
    triggerSwapAnim();
  };

  const backToArchive = () => {
    setSelection({ fromParam: paramArticleId, articleId: null });
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("artikel");
      window.history.replaceState({}, "", url.toString());
    }
    smoothScrollToTop();
    triggerSwapAnim();
  };

  const openContact = (subject?: string) => {
    setContactSubject(
      subject ?? "Informasi Publikasi & Humas SMKN 1 Adiwerna"
    );
    setContactOpen(true);
  };

  const activeLiveArticle = activeArticle
    ? enrichedArticles.find((a) => a.id === activeArticle.id) ?? enrichedArticles[0]
    : null;

  const relatedArticles = activeLiveArticle
    ? enrichedArticles
        .filter((a) => a.id !== activeLiveArticle.id)
        .slice(0, 3)
    : [];

  const relatedMajor = activeLiveArticle?.relatedMajorCode
    ? MAJORS.find((m) => m.code === activeLiveArticle.relatedMajorCode) ?? null
    : null;

  // Wide featured item in Archive (only in "Semua" + no query + newest sort)
  const showWideSpotlight =
    activeCategory === "Semua" &&
    searchQuery.trim() === "" &&
    sortMode === "terbaru";

  const wideArchiveItem = showWideSpotlight
    ? filteredArchive.find((a) => a.id === "mou-dudi") ?? null
    : null;

  const ledgerArchiveItems = showWideSpotlight
    ? filteredArchive.filter(
        (a) => a.id !== leadArticle.id && a.id !== wideArchiveItem?.id
      )
    : filteredArchive;

  return (
    <div ref={rootRef} className="relative min-h-screen overflow-x-clip bg-[#F0F7FE]">
      <LiquidGlassNav activeSection="berita" onOpenContact={openContact} />

      <main ref={swapRef} className="relative overflow-x-clip">
        {activeLiveArticle ? (
          /* ================= DETAIL ARTIKEL VIEW (?artikel=...) ================= */
          <>
            <section
              id="berita-hero"
              className="relative flex min-h-[380px] items-end overflow-hidden bg-[#091322] pt-28 pb-10 sm:min-h-[420px] sm:pt-34 sm:pb-12"
            >
              <div
                aria-hidden="true"
                className="berita-hero-bg-parallax pointer-events-none absolute inset-x-0 -top-20 -bottom-20 will-change-transform"
              >
                <Image
                  src="/images/hero-smkn1adw.jpg"
                  alt="Kampus SMK Negeri 1 Adiwerna"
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
                    "linear-gradient(90deg, rgba(9,19,34,0.96) 0%, rgba(9,19,34,0.82) 55%, rgba(9,19,34,0.45) 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[160px]"
                style={{
                  background:
                    "linear-gradient(to top, rgba(9,19,34,0.96) 0%, rgba(9,19,34,0) 100%)",
                }}
              />

              <div className="berita-hero-fg-parallax relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-8 lg:px-12">
                <div className="berita-hero-reveal flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={backToArchive}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Kembali ke Semua Berita</span>
                  </button>
                  <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#38BDF8] uppercase sm:text-[12px]">
                    <Link href="/" className="text-white/60 hover:text-white">
                      Beranda
                    </Link>{" "}
                    /{" "}
                    <button
                      type="button"
                      onClick={backToArchive}
                      className="cursor-pointer text-white/60 hover:text-white"
                    >
                      Berita
                    </button>{" "}
                    / {activeLiveArticle.category}
                  </p>
                </div>

                <h1 className="berita-hero-reveal berita-swap-anim mt-4 max-w-[1040px] text-[26px] leading-[1.15] font-black tracking-[-0.03em] text-white sm:text-[42px] sm:leading-[1.16]">
                  {activeLiveArticle.title}
                </h1>

                <div className="berita-hero-reveal berita-swap-anim mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] font-medium tracking-[0.04em] text-[#D1D5DB] uppercase sm:text-[12px]">
                  <span>{activeLiveArticle.dateLabel}</span>
                  <span aria-hidden="true" className="text-white/30">
                    ·
                  </span>
                  <span>{activeLiveArticle.author}</span>
                  <span aria-hidden="true" className="text-white/30">
                    ·
                  </span>
                  <span>Estimasi baca {activeLiveArticle.readMinutes} menit</span>
                  <span aria-hidden="true" className="text-white/30">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#38BDF8]">
                    <Eye className="h-3.5 w-3.5" />
                    {formatViews(activeLiveArticle.liveViews)} kali dibaca
                  </span>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <span className="h-[2px] w-14 bg-[#38BDF8]" />
                  <span className="h-px flex-1 bg-white/15" />
                </div>
              </div>
            </section>

            {/* READER CANVAS */}
            <section className="relative bg-white py-10 sm:py-14">
              <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
                {/* Double-Bezel Full Article Photo */}
                <div className="berita-swap-anim overflow-hidden rounded-[20px] border border-[#C5DFF5] bg-[#F0F7FE] p-2 sm:rounded-[24px] sm:p-3">
                  <div className="relative aspect-[16/9] max-h-[460px] w-full overflow-hidden rounded-[14px] bg-[#0F1D32] sm:rounded-[16px]">
                    <Image
                      src={activeLiveArticle.imageSrc}
                      alt={activeLiveArticle.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 1280px"
                      className="object-cover"
                    />
                  </div>
                  <p className="px-2 pt-3 pb-1 text-[12px] font-medium text-[#4B5563] sm:px-3 sm:text-[13px]">
                    {activeLiveArticle.caption}
                  </p>
                </div>

                {/* Two-Column Reading Grid */}
                <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
                  {/* Left Sidebar: Info Publikasi + Berita Terkait + Most Viewed */}
                  <aside className="space-y-9 lg:col-span-4">
                    <div>
                      <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#0369A1] uppercase">
                        Informasi Publikasi
                      </p>
                      <dl className="mt-3 divide-y divide-[#D0E4F5] border-y border-[#B0CFE9]">
                        <div className="py-3">
                          <dt className="font-mono text-[10.5px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
                            Kategori
                          </dt>
                          <dd className="mt-0.5 text-[14px] font-bold text-[#091322]">
                            {activeLiveArticle.category}
                          </dd>
                        </div>
                        <div className="py-3">
                          <dt className="font-mono text-[10.5px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
                            Tanggal Terbit
                          </dt>
                          <dd className="mt-0.5 text-[14px] font-semibold text-[#091322]">
                            {activeLiveArticle.dateLabel}
                          </dd>
                        </div>
                        <div className="py-3">
                          <dt className="font-mono text-[10.5px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
                            Total Pembaca (Views)
                          </dt>
                          <dd className="mt-0.5 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0369A1]">
                            <Eye className="h-3.5 w-3.5" />
                            <span>
                              {formatViews(activeLiveArticle.liveViews)} kali dibaca
                            </span>
                          </dd>
                        </div>
                        {relatedMajor ? (
                          <div className="py-3">
                            <dt className="font-mono text-[10.5px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
                              Program Terkait
                            </dt>
                            <dd className="mt-0.5">
                              <Link
                                href={`/program-keahlian/?jurusan=${relatedMajor.code}`}
                                className="inline-flex items-center gap-1 text-[14px] font-bold text-[#0369A1] hover:underline"
                              >
                                <span>
                                  {relatedMajor.name} ({relatedMajor.code})
                                </span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </Link>
                            </dd>
                          </div>
                        ) : null}
                      </dl>
                    </div>

                    {/* Berita Terkait Lainnya */}
                    <div>
                      <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#0369A1] uppercase">
                        Berita Terkait Lainnya
                      </p>
                      <div className="mt-3 divide-y divide-[#D0E4F5] border-y border-[#B0CFE9]">
                        {relatedArticles.map((rel) => (
                          <button
                            key={rel.id}
                            type="button"
                            onClick={() => openArticle(rel.id)}
                            className="group block w-full cursor-pointer py-3.5 text-left"
                          >
                            <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#6B7280] uppercase">
                              <span>{rel.category}</span>
                              <span>{formatViews(rel.liveViews)} views</span>
                            </div>
                            <p className="mt-1 text-[14px] leading-snug font-bold text-[#091322] transition-colors group-hover:text-[#0369A1]">
                              {rel.title}{" "}
                              <ArrowUpRight className="inline h-3.5 w-3.5 text-[#9CA3AF] group-hover:text-[#0369A1]" />
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Most Viewed Compact Dark Card */}
                    <div className="rounded-[20px] bg-[#091322] p-5 text-white">
                      <div className="flex items-center gap-2 font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#38BDF8] uppercase">
                        <TrendingUp className="h-3.5 w-3.5" />
                        <span>Most Viewed · Terpopuler</span>
                      </div>
                      <div className="mt-4 divide-y divide-[#1E3454] border-t border-[#1E3454]">
                        {mostViewedArticles.slice(0, 3).map((mv, i) => (
                          <button
                            key={mv.id}
                            type="button"
                            onClick={() => openArticle(mv.id)}
                            className="group flex w-full cursor-pointer items-start gap-3 py-3 text-left"
                          >
                            <span className="font-mono text-[13px] font-bold text-[#38BDF8]">
                              0{i + 1}
                            </span>
                            <div className="min-w-0">
                              <p className="line-clamp-2 text-[13px] leading-snug font-bold text-white transition-colors group-hover:text-[#38BDF8]">
                                {mv.title}
                              </p>
                              <p className="mt-1 font-mono text-[10px] text-[#9CA3AF]">
                                {formatViews(mv.liveViews)} views
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </aside>

                  {/* Right Editorial Prose Column */}
                  <article className="berita-swap-anim lg:col-span-8">
                    <p className="text-[17px] leading-[1.68] font-semibold text-[#091322] sm:text-[19px]">
                      {activeLiveArticle.leadParagraph}
                    </p>

                    <div className="mt-6 space-y-5 text-[15px] leading-[1.78] text-[#374151] sm:text-[16px]">
                      {activeLiveArticle.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>

                    {/* Sky-Accented Midnight Navy Pull Quote */}
                    <blockquote className="my-8 flex gap-4 rounded-[18px] bg-[#091322] p-6 text-white sm:gap-5 sm:rounded-[20px] sm:p-7">
                      <span
                        aria-hidden="true"
                        className="w-1 shrink-0 rounded-full bg-[#38BDF8]"
                      />
                      <div>
                        <p className="text-[16px] leading-[1.55] font-bold sm:text-[18px]">
                          “{activeLiveArticle.quote.text}”
                        </p>
                        <footer className="mt-3 font-mono text-[11px] font-bold tracking-[0.08em] text-[#38BDF8] uppercase">
                          — {activeLiveArticle.quote.attribution}
                        </footer>
                      </div>
                    </blockquote>

                    <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#091322] sm:text-[23px]">
                      {activeLiveArticle.subheading}
                    </h2>

                    <p className="mt-3 text-[15px] leading-[1.78] text-[#374151] sm:text-[16px]">
                      {activeLiveArticle.closingParagraph}
                    </p>

                    <div className="mt-10 flex flex-col gap-3 border-t border-[#B0CFE9] pt-7 sm:flex-row sm:items-center">
                      <button
                        type="button"
                        onClick={backToArchive}
                        className="inline-flex h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#091322] px-6 text-[13.5px] font-bold text-white transition-colors hover:bg-[#162A45]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Kembali ke Semua Berita</span>
                      </button>

                      {relatedMajor ? (
                        <Link
                          href={`/program-keahlian/?jurusan=${relatedMajor.code}`}
                          className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full border border-[#7DD3FC] bg-[#F0F7FE] px-6 text-[13.5px] font-bold text-[#0369A1] transition-colors hover:bg-[#E0F2FE]"
                        >
                          <span>
                            Lihat Program {relatedMajor.name} ({relatedMajor.code})
                          </span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      ) : null}
                    </div>
                  </article>
                </div>
              </div>
            </section>
          </>
        ) : (
          /* ================= PORTAL ARSIP & MOST VIEWED VIEW (/berita/) ================= */
          <>
            <section
              id="berita-hero"
              className="relative flex min-h-[410px] items-end overflow-hidden bg-[#091322] pt-28 pb-11 sm:min-h-[460px] sm:pt-36 sm:pb-12"
            >
              <div
                aria-hidden="true"
                className="berita-hero-bg-parallax pointer-events-none absolute inset-x-0 -top-20 -bottom-20 will-change-transform"
              >
                <Image
                  src="/images/hero-smkn1adw.jpg"
                  alt="Kampus SMK Negeri 1 Adiwerna"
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
                    "linear-gradient(90deg, rgba(9,19,34,0.95) 0%, rgba(9,19,34,0.78) 54%, rgba(9,19,34,0.4) 100%)",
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

              <div className="berita-hero-fg-parallax relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-8 lg:px-12">
                <p className="berita-hero-reveal font-mono text-[11px] font-bold tracking-[0.08em] text-[#38BDF8] sm:text-[12px]">
                  <Link href="/" className="text-white/65 hover:text-white">
                    Beranda
                  </Link>{" "}
                  / Berita &amp; Informasi Sekolah
                </p>

                <h1 className="berita-hero-reveal mt-3 max-w-[840px] text-[28px] leading-[1.12] font-black tracking-[-0.03em] text-white sm:text-[46px] sm:leading-[1.14]">
                  Berita, Prestasi &amp;
                  <span className="block">Kabar Vokasi Kampus.</span>
                </h1>

                <p className="berita-hero-reveal mt-3.5 max-w-[740px] text-[13.5px] leading-[1.58] text-[#D1D5DB] sm:text-[16px]">
                  Publikasi resmi prestasi peserta didik tingkat nasional, kemitraan
                  dunia industri, pengembangan kurikulum kejuruan, serta agenda kampus
                  SMK Negeri 1 Adiwerna.
                </p>

                {/* Category Filter Tabs + Search Bar */}
                <div className="berita-hero-reveal mt-7 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div
                    role="tablist"
                    aria-label="Filter Kategori Berita"
                    className="flex flex-wrap items-center gap-2"
                  >
                    {CATEGORY_TABS.map((cat) => {
                      const active = activeCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveCategory(cat)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[11.5px] font-bold transition-all sm:px-4 sm:text-[12px] ${
                            active
                              ? "bg-[#FF5A1F] text-white shadow-[0_6px_18px_-6px_rgba(255,90,31,0.6)]"
                              : "border border-white/18 bg-white/8 text-[#E5E7EB] hover:bg-white/16 hover:text-white"
                          }`}
                        >
                          <span>
                            {cat === "Semua"
                              ? `Semua (${enrichedArticles.length})`
                              : cat}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <label className="relative block w-full lg:w-[290px]">
                    <Search className="pointer-events-none absolute top-1/2 left-4 h-3.5 w-3.5 -translate-y-1/2 text-[#9CA3AF]" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari judul berita atau topik..."
                      aria-label="Cari berita sekolah"
                      className="h-[38px] w-full rounded-full border border-white/20 bg-white/10 pr-4 pl-10 text-[12.5px] text-white placeholder-[#9CA3AF] transition-colors outline-none focus:border-[#FF5A1F] focus:bg-white/15"
                    />
                  </label>
                </div>
              </div>
            </section>

            {/* 01 · SOROTAN UTAMA REDAKSI (FLUSH DOUBLE-CARD LAYOUT WITHOUT CUTTING GRID LINES) */}
            <section className="relative border-b border-[#C5DFF5] bg-[#F0F7FE] py-12 sm:py-16">
              <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#0369A1] uppercase sm:text-[12px]">
                    01 · Sorotan Utama Redaksi
                  </p>
                  <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
                    Terbaru · {leadArticle.dateLabel}
                  </p>
                </div>

                <div className="berita-reveal mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
                  {/* Left Double-Bezel Lead Photo */}
                  <div className="flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#C5DFF5] bg-white p-2.5 lg:col-span-7">
                    <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden rounded-[14px] bg-[#0F1D32] lg:min-h-[360px]">
                      <Image
                        src={leadArticle.imageSrc}
                        alt={leadArticle.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 720px"
                        className="object-cover"
                      />
                    </div>
                    <p className="px-3 pt-3.5 pb-1 text-[12.5px] font-medium text-[#4B5563]">
                      {leadArticle.caption}
                    </p>
                  </div>

                  {/* Right Aligned Story Spec Card (Clean white surface, symmetric padding, views readout) */}
                  <div className="flex flex-col justify-between rounded-[22px] border border-[#C5DFF5] bg-white p-6 sm:p-7 lg:col-span-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#0369A1] uppercase">
                          {leadArticle.category} · {leadArticle.dateLabel}
                        </p>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#374151]">
                          <Eye className="h-3.5 w-3.5 text-[#0284C7]" />
                          {formatViews(leadArticle.liveViews)} VIEWS
                        </span>
                      </div>

                      <h2 className="mt-3 text-[23px] leading-[1.2] font-black tracking-[-0.025em] text-[#091322] sm:text-[28px]">
                        {leadArticle.title}
                      </h2>

                      <p className="mt-3 text-[14px] leading-[1.6] text-[#4B5563] sm:text-[14.5px]">
                        {leadArticle.excerpt}
                      </p>

                      <dl className="mt-5 divide-y divide-[#D0E4F5] border-y border-[#B0CFE9]">
                        {leadArticle.specs.map((spec) => (
                          <div
                            key={spec.key}
                            className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-12 sm:items-center sm:gap-3"
                          >
                            <dt className="font-mono text-[10.5px] font-medium tracking-[0.06em] text-[#6B7280] uppercase sm:col-span-5">
                              {spec.key}
                            </dt>
                            <dd
                              className={`text-[13px] font-semibold sm:col-span-7 sm:text-[13.5px] ${
                                spec.highlight
                                  ? "font-bold text-[#0369A1]"
                                  : "text-[#091322]"
                              }`}
                            >
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => openArticle(leadArticle.id)}
                        className="group inline-flex h-[46px] cursor-pointer items-center gap-3 rounded-full bg-[#091322] pr-1.5 pl-5 text-[13px] font-bold text-white transition-colors hover:bg-[#162A45]"
                      >
                        <span>Baca Artikel Lengkap</span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5A1F] text-white transition-transform group-hover:scale-105">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </button>

                      <span className="text-[12px] font-semibold text-[#6B7280]">
                        {leadArticle.readMinutes} mnt baca ·{" "}
                        {formatViews(leadArticle.liveViews)} dibaca
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 02 · ARSIP PUBLIKASI & MOST VIEWED RANKING */}
            <section className="relative bg-white py-12 sm:py-16">
              <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#0369A1] uppercase sm:text-[12px]">
                      02 · Arsip Publikasi &amp; Kegiatan
                    </p>
                    <h2 className="mt-2 text-[24px] leading-[1.15] font-black tracking-[-0.03em] text-[#091322] sm:text-[34px]">
                      Kabar Kemitraan, Akademik &amp; Ekosistem Sekolah
                    </h2>
                  </div>

                  {/* Sort Switcher: Terbaru vs Most Viewed */}
                  <div className="flex items-center gap-2 self-start md:self-auto">
                    <button
                      type="button"
                      onClick={() => setSortMode("terbaru")}
                      className={`cursor-pointer rounded-full px-4 py-2 text-[12px] font-bold transition-colors ${
                        sortMode === "terbaru"
                          ? "bg-[#091322] text-white"
                          : "border border-[#B0CFE9] bg-[#F0F7FE] text-[#374151] hover:border-[#0369A1]"
                      }`}
                    >
                      Terbaru
                    </button>
                    <button
                      type="button"
                      onClick={() => setSortMode("terpopuler")}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-bold transition-colors ${
                        sortMode === "terpopuler"
                          ? "bg-[#FF5A1F] text-white"
                          : "border border-[#B0CFE9] bg-[#F0F7FE] text-[#374151] hover:border-[#FF5A1F] hover:text-[#E84A0C]"
                      }`}
                    >
                      <Flame className="h-3.5 w-3.5" />
                      <span>Paling Banyak Dibaca (Views)</span>
                    </button>
                  </div>
                </div>

                {/* Main 8/4 Editorial Grid */}
                <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                  {/* Left 8-Col Archive Stream */}
                  <div className="space-y-7 lg:col-span-8">
                    {wideArchiveItem ? (
                      <button
                        type="button"
                        onClick={() => openArticle(wideArchiveItem.id)}
                        className="berita-reveal bg-diag-hatch-subtle group grid w-full cursor-pointer grid-cols-1 gap-4 overflow-hidden rounded-[20px] border border-[#C5DFF5] bg-[#F0F7FE] p-3 text-left transition-colors hover:border-[#0284C7]/55 sm:grid-cols-12 sm:p-3.5"
                      >
                        <div className="flex flex-col justify-between p-3 sm:col-span-7 sm:p-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] font-bold text-[#0369A1] uppercase">
                              <span>{wideArchiveItem.category}</span>
                              <span>·</span>
                              <span>{wideArchiveItem.dateLabel}</span>
                              <span>·</span>
                              <span className="inline-flex items-center gap-1 text-[#4B5563]">
                                <Eye className="h-3 w-3 text-[#0284C7]" />
                                {formatViews(wideArchiveItem.liveViews)} views
                              </span>
                            </div>
                            <h3 className="mt-2 text-[19px] leading-snug font-bold text-[#091322] transition-colors group-hover:text-[#0369A1] sm:text-[21px]">
                              {wideArchiveItem.title}
                            </h3>
                            <p className="mt-2 text-[13.5px] leading-relaxed text-[#4B5563]">
                              {wideArchiveItem.excerpt}
                            </p>
                          </div>

                          <p className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-bold text-[#091322] group-hover:text-[#0369A1]">
                            <span>Baca artikel lengkap</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </p>
                        </div>

                        <div className="relative min-h-[170px] overflow-hidden rounded-[14px] bg-white sm:col-span-5 sm:min-h-[200px]">
                          <Image
                            src={wideArchiveItem.imageSrc}
                            alt={wideArchiveItem.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 340px"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        </div>
                      </button>
                    ) : null}

                    {/* Editorial Photo Ledger Rows */}
                    {ledgerArchiveItems.length > 0 ? (
                      <div className="divide-y divide-[#D0E4F5] border-y border-[#B0CFE9]">
                        {ledgerArchiveItems.map((article) => (
                          <button
                            key={article.id}
                            type="button"
                            onClick={() => openArticle(article.id)}
                            className="group flex w-full cursor-pointer flex-col gap-4 py-5 text-left transition-colors hover:bg-[#F0F7FE]/65 sm:flex-row sm:items-center sm:justify-between sm:px-2"
                          >
                            <div className="flex items-start gap-4">
                              <div className="relative h-[78px] w-[112px] shrink-0 overflow-hidden rounded-[12px] bg-[#0F1D32] sm:h-[92px] sm:w-[144px]">
                                <Image
                                  src={article.imageSrc}
                                  alt={article.title}
                                  fill
                                  sizes="144px"
                                  className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                                />
                              </div>

                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] font-bold text-[#0369A1] uppercase">
                                  <span>{article.category}</span>
                                  <span>·</span>
                                  <span>{article.dateLabel}</span>
                                  <span>·</span>
                                  <span className="inline-flex items-center gap-1 text-[#4B5563]">
                                    <Eye className="h-3 w-3 text-[#0284C7]" />
                                    {formatViews(article.liveViews)} views
                                  </span>
                                </div>
                                <h3 className="mt-1.5 text-[16px] leading-snug font-bold text-[#091322] transition-colors group-hover:text-[#0369A1] sm:text-[18px]">
                                  {article.title}
                                </h3>
                                <p className="mt-1 line-clamp-2 text-[13px] text-[#6B7280]">
                                  {article.excerpt}
                                </p>
                              </div>
                            </div>

                            <span className="inline-flex shrink-0 items-center gap-1 self-end font-sans text-[12.5px] font-bold text-[#091322] group-hover:text-[#0369A1] sm:self-center">
                              <span>Baca</span>
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-[18px] border border-[#C5DFF5] bg-[#F0F7FE] p-8 text-center">
                        <p className="text-[15px] font-bold text-[#091322]">
                          Tidak ada berita yang sesuai filter pencarian.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveCategory("Semua");
                            setSearchQuery("");
                          }}
                          className="mt-3 cursor-pointer text-[13px] font-bold text-[#0369A1] hover:underline"
                        >
                          Reset filter berita
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Right 4-Col Midnight Navy MOST VIEWED / Paling Banyak Dibaca Panel */}
                  <aside className="berita-reveal relative overflow-hidden rounded-[22px] bg-[#091322] p-6 text-white sm:p-7 lg:sticky lg:top-24 lg:col-span-4">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(56,189,248,0.2) 0%, rgba(9,19,34,0) 70%)",
                      }}
                    />

                    <div className="relative z-10">
                      <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.1em] text-[#38BDF8] uppercase">
                        <TrendingUp className="h-3.5 w-3.5" />
                        <span>Most Viewed · Terpopuler</span>
                      </div>

                      <h3 className="mt-2 text-[22px] font-black tracking-[-0.02em] text-white">
                        Paling Banyak Dibaca
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#9CA3AF]">
                        Peringkat publikasi dengan jumlah pembaca tertinggi oleh
                        siswa, wali murid, dan mitra industri.
                      </p>

                      <div className="mt-5 divide-y divide-[#1E3454] border-y border-[#1E3454]">
                        {mostViewedArticles.slice(0, 5).map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => openArticle(item.id)}
                            className="group flex w-full cursor-pointer items-start gap-3.5 py-4 text-left"
                          >
                            <span
                              className={`font-mono text-[15px] font-bold ${
                                idx < 2 ? "text-[#38BDF8]" : "text-[#9CA3AF]"
                              }`}
                            >
                              0{idx + 1}
                            </span>

                            <div className="min-w-0 flex-1">
                              <p className="text-[14px] leading-snug font-bold text-white transition-colors group-hover:text-[#38BDF8]">
                                {item.title}
                              </p>
                              <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[10.5px] font-bold uppercase">
                                <span
                                  className={`inline-flex items-center gap-1 ${
                                    idx < 2 ? "text-[#38BDF8]" : "text-[#9CA3AF]"
                                  }`}
                                >
                                  <Eye className="h-3 w-3" />
                                  {formatViews(item.liveViews)} views
                                </span>
                                <span className="text-[#4B5563]">·</span>
                                <span className="text-[#9CA3AF]">
                                  {item.category}
                                </span>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>

                      {/* #1 Most Viewed Weekly Spotlight */}
                      <button
                        type="button"
                        onClick={() => openArticle(topPopArticle.id)}
                        className="group mt-5 block w-full cursor-pointer rounded-[14px] border border-[#233C61] bg-[#132642] p-4 text-left transition-colors hover:border-[#38BDF8]/50"
                      >
                        <p className="font-mono text-[10px] font-bold tracking-[0.08em] text-[#38BDF8] uppercase">
                          Artikel #1 Terbanyak Dibaca ·{" "}
                          {formatViews(topPopArticle.liveViews)} kali
                        </p>
                        <p className="mt-1.5 text-[14px] leading-snug font-bold text-white group-hover:text-[#7DD3FC]">
                          {topPopArticle.title}
                        </p>
                        <p className="mt-2 inline-flex items-center gap-1 text-[12px] font-bold text-[#38BDF8]">
                          <span>Buka artikel terpopuler</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </p>
                      </button>
                    </div>
                  </aside>
                </div>
              </div>
            </section>
          </>
        )}

        {/* PRE-FOOTER MIDNIGHT NAVY & SOLAR CTA */}
        <PreFooterCta
          sectionClassName="bg-white py-10 sm:py-14"
          revealClassName="berita-reveal"
          title="Informasi Publikasi & Humas Sekolah"
          description="Kebutuhan peliputan kegiatan siswa, kemitraan DUDI, Bursa Kerja Khusus (BKK), maupun informasi penerimaan peserta didik."
          primaryLabel="Hubungi Humas"
          onPrimaryClick={() => openContact()}
          secondaryLabel="7 Program Keahlian"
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
