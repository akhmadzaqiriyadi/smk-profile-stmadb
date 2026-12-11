"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SCHOOL_CONTACT } from "@/data/school";

interface LandingKontakSectionProps {
  selectedTopicSignal?: { topic: string; nonce: number } | null;
}

export function LandingKontakSection({
  selectedTopicSignal,
}: LandingKontakSectionProps) {
  const [topicSelection, setTopicSelection] = useState<{
    fromNonce: number;
    topic: string;
  } | null>(null);
  const [name, setName] = useState("");
  const [institution, setInstitution] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const signalNonce = selectedTopicSignal?.nonce ?? 0;
  const activeTopic =
    topicSelection && topicSelection.fromNonce === signalNonce
      ? topicSelection.topic
      : selectedTopicSignal?.topic ?? SCHOOL_CONTACT.topics[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName("");
    setInstitution("");
    setMessage("");
  };

  return (
    <section
      id="kontak"
      className="relative border-t border-[#C5DFF5] bg-[#F0F7FE] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Heading + 4-Row Borderless Contact Ledger */}
          <div className="closing-reveal lg:col-span-5">
            <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#0369A1] uppercase sm:text-[12px]">
              {SCHOOL_CONTACT.eyebrow}
            </p>
            <h2 className="mt-2.5 text-[24px] leading-[1.15] font-black tracking-[-0.03em] text-[#091322] sm:text-[36px] sm:leading-[1.18]">
              {SCHOOL_CONTACT.headline}
              <span className="block">{SCHOOL_CONTACT.headlineLine2}</span>
            </h2>
            <p className="mt-3 max-w-[500px] text-[13.5px] leading-[1.6] text-[#4B5563] sm:text-[15px]">
              {SCHOOL_CONTACT.subcopy}
            </p>

            <dl className="mt-7 divide-y divide-[#D0E4F5] border-y border-[#B0CFE9]">
              {SCHOOL_CONTACT.ledgerRows.map((row) => (
                <div
                  key={row.key}
                  className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:items-start sm:gap-4"
                >
                  <dt className="font-mono text-[10.5px] font-medium tracking-[0.08em] text-[#6B7280] uppercase sm:col-span-5 sm:pt-0.5">
                    {row.key}
                  </dt>
                  <dd
                    className={`text-[13px] leading-relaxed sm:col-span-7 sm:text-[13.5px] ${
                      row.highlight
                        ? "font-bold text-[#0369A1]"
                        : "font-semibold text-[#091322]"
                    }`}
                  >
                    {row.key === "Surel Elektronik" ? (
                      <a
                        href={`mailto:${row.value}`}
                        className="hover:underline"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Clean White Editorial Form Surface Matching FigCraft */}
          <div className="closing-reveal rounded-[20px] border border-[#C5DFF5] bg-white p-5 sm:rounded-[22px] sm:p-8 lg:col-span-7">
            <h3 className="text-[18px] font-bold tracking-[-0.02em] text-[#091322] sm:text-[20px]">
              Kirim Pesan Langsung ke Sekretariat
            </h3>
            <p className="mt-1 text-[12.5px] text-[#6B7280] sm:text-[13px]">
              Pilih topik keperluan dan lengkapi data diri untuk ditindaklanjuti
              unit humas atau tata usaha.
            </p>

            {/* Topic Pill Bar */}
            <div
              role="radiogroup"
              aria-label="Topik keperluan"
              className="mt-5 flex flex-wrap items-center gap-2"
            >
              {SCHOOL_CONTACT.topics.map((topic) => {
                const selected = activeTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => {
                      setSubmitted(false);
                      setTopicSelection({ fromNonce: signalNonce, topic });
                    }}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[11.5px] transition-colors sm:px-4 sm:text-[12px] ${
                      selected
                        ? "bg-[#091322] font-bold text-white"
                        : "border border-[#B0CFE9] bg-[#F0F7FE] font-semibold text-[#374151] hover:border-[#0369A1] hover:text-[#091322]"
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            {submitted ? (
              <div className="mt-6 rounded-[16px] border border-[#0284C7]/30 bg-[#F0F7FE] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0369A1]" />
                  <div>
                    <p className="text-[15px] font-bold text-[#091322]">
                      Permohonan Informasi Tercatat
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4B5563]">
                      Terima kasih,{" "}
                      <span className="font-semibold text-[#091322]">
                        {name}
                      </span>
                      {institution ? ` (${institution})` : ""}. Pesan terkait{" "}
                      <span className="font-semibold text-[#0369A1]">
                        {activeTopic}
                      </span>{" "}
                      telah diteruskan untuk ditindaklanjuti sekretariat SMK
                      Negeri 1 Adiwerna.
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="cursor-pointer rounded-full bg-[#091322] px-5 py-2 text-[12.5px] font-bold text-white transition-colors hover:bg-[#162A45]"
                      >
                        Kirim Pesan Lainnya
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="landing-contact-name"
                      className="block text-[12px] font-semibold text-[#374151]"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="landing-contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama calon siswa / wali / mitra"
                      className="mt-1.5 h-[42px] w-full rounded-[12px] border border-[#B0CFE9] bg-[#F0F7FE] px-3.5 text-[13px] text-[#091322] placeholder-[#6B7280] transition-colors outline-none focus:border-[#0284C7] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="landing-contact-inst"
                      className="block text-[12px] font-semibold text-[#374151]"
                    >
                      Asal Sekolah / Instansi
                    </label>
                    <input
                      id="landing-contact-inst"
                      type="text"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      placeholder="SMP / Perusahaan / Alumni (Opsional)"
                      className="mt-1.5 h-[42px] w-full rounded-[12px] border border-[#B0CFE9] bg-[#F0F7FE] px-3.5 text-[13px] text-[#091322] placeholder-[#6B7280] transition-colors outline-none focus:border-[#0284C7] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="landing-contact-msg"
                    className="block text-[12px] font-semibold text-[#374151]"
                  >
                    Pesan atau Pertanyaan
                  </label>
                  <textarea
                    id="landing-contact-msg"
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan kebutuhan informasi program keahlian, jadwal PKL, atau konfirmasi BKK..."
                    className="mt-1.5 w-full resize-none rounded-[12px] border border-[#B0CFE9] bg-[#F0F7FE] px-3.5 py-3 text-[13px] text-[#091322] placeholder-[#6B7280] transition-colors outline-none focus:border-[#0284C7] focus:bg-white"
                  />
                </div>

                <div className="pt-1">
                  <MagneticButton
                    type="submit"
                    className="solar-gradient-btn inline-flex h-[46px] w-full items-center justify-between gap-3 rounded-full pr-1.5 pl-5 text-[13px] font-bold text-white sm:h-[48px] sm:w-auto"
                  >
                    <span>Kirim Permohonan Informasi</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#091322]/20 sm:h-[34px] sm:w-[34px]">
                      <ArrowUpRight className="h-3.5 w-3.5 text-white" />
                    </span>
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Full-Width Double-Bezel Visual Campus Map */}
        <div className="closing-reveal mt-6 overflow-hidden rounded-[20px] border border-[#C5DFF5] bg-white p-2 sm:mt-8 sm:rounded-[22px] sm:p-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 pt-1 pb-2.5 sm:px-3">
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#0369A1]" />
              <p className="font-mono text-[10.5px] font-bold tracking-[0.08em] text-[#091322] uppercase sm:text-[11px]">
                Peta Lokasi Kampus · Desa Pesarean, Adiwerna
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden font-mono text-[10.5px] font-medium text-[#6B7280] sm:inline">
                {SCHOOL_CONTACT.coordinatesLabel}
              </span>
              <a
                href={SCHOOL_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-[34px] items-center gap-2 rounded-full bg-[#091322] pr-1 pl-3.5 text-[11.5px] font-bold text-white transition-all duration-200 hover:bg-[#162A45]"
              >
                <span>Buka Rute Maps</span>
                <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#FF5A1F] text-white transition-transform duration-200 group-hover:scale-105">
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </div>
          </div>

          <div className="relative h-[240px] w-full overflow-hidden rounded-[14px] border border-[#C5DFF5] bg-[#E6F1FB] sm:h-[320px]">
            <iframe
              title="Peta Lokasi SMK Negeri 1 Adiwerna"
              src={SCHOOL_CONTACT.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
