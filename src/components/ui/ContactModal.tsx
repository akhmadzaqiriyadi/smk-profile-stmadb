"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Mail, MapPin, Phone, X } from "lucide-react";

interface ContactModalProps {
  open: boolean;
  subject: string;
  onClose: () => void;
}

export function ContactModal({ open, subject, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [institution, setInstitution] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setInstitution("");
    setMessage("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        onClick={resetAndClose}
        className="fixed inset-0 bg-[#091322]/60 backdrop-blur-sm"
      />
      <div className="relative z-10 w-full max-w-lg rounded-3xl border border-[#C5DFF5] bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#0369A1] uppercase">
              Layanan Informasi Resmi
            </p>
            <h3
              id="contact-modal-title"
              className="mt-1.5 text-[22px] font-bold tracking-[-0.02em] text-[#091322]"
            >
              {subject}
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Tutup dialog"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#C5DFF5] text-[#4B5563] hover:bg-[#F0F7FE]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2 rounded-2xl border border-[#C5DFF5] bg-[#F0F7FE] p-4 text-[13px] text-[#374151]">
          <p className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 shrink-0 text-[#0369A1]" />
            <span>Jl. Raya II, PO BOX 24, Desa Pesarean, Kec. Adiwerna, Kab. Tegal 52194</span>
          </p>
          <p className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 shrink-0 text-[#0369A1]" />
            <span>info@smkn1adiwerna.sch.id</span>
          </p>
          <p className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-[#0369A1]" />
            <span>Telp. (0283) 443768 · Sekretariat &amp; Bursa Kerja Khusus (BKK)</span>
          </p>
        </div>

        {submitted ? (
          <div className="mt-5 rounded-2xl border border-[#0284C7]/30 bg-[#F0F7FE] p-5 text-center">
            <p className="text-[15px] font-semibold text-[#091322]">
              Permohonan Informasi Tercatat
            </p>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4B5563]">
              Terima kasih, {name || "Bapak/Ibu"}. Pesan untuk keperluan{" "}
              <span className="font-medium text-[#091322]">{subject}</span> telah disiapkan
              untuk ditindaklanjuti oleh unit humas dan tata usaha sekolah.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="solar-gradient-btn mt-4 cursor-pointer rounded-full px-6 py-2 text-[13.5px] font-semibold text-white"
            >
              Selesai
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-[13px] font-semibold text-[#091322]"
              >
                Nama Lengkap
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama calon peserta didik / orang tua / mitra"
                className="mt-1.5 w-full rounded-xl border border-[#B0CFE9] bg-white px-3.5 py-2.5 text-[14px] text-[#091322] outline-none focus:border-[#0284C7]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-inst"
                className="block text-[13px] font-semibold text-[#091322]"
              >
                Asal Sekolah / Instansi / Perusahaan
              </label>
              <input
                id="contact-inst"
                type="text"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                placeholder="Opsional"
                className="mt-1.5 w-full rounded-xl border border-[#B0CFE9] bg-white px-3.5 py-2.5 text-[14px] text-[#091322] outline-none focus:border-[#0284C7]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-msg"
                className="block text-[13px] font-semibold text-[#091322]"
              >
                Keperluan Informasi
              </label>
              <textarea
                id="contact-msg"
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan pertanyaan mengenai program keahlian, PKL, atau BKK..."
                className="mt-1.5 w-full resize-none rounded-xl border border-[#B0CFE9] bg-white px-3.5 py-2.5 text-[14px] text-[#091322] outline-none focus:border-[#0284C7]"
              />
            </div>

            <div className="flex justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={resetAndClose}
                className="cursor-pointer rounded-full border border-[#B0CFE9] px-5 py-2.5 text-[13.5px] font-semibold text-[#4B5563] hover:bg-[#F0F7FE]"
              >
                Batal
              </button>
              <button
                type="submit"
                className="solar-gradient-btn inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold text-white"
              >
                <span>Kirim Permohonan</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

