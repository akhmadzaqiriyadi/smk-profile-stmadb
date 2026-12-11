import { Suspense } from "react";
import type { Metadata } from "next";
import { BeritaClient } from "@/features/berita/BeritaClient";

export const metadata: Metadata = {
  title: "Berita & Informasi Sekolah | SMK Negeri 1 Adiwerna",
  description:
    "Publikasi resmi prestasi siswa LKS, kemitraan DUDI, kurikulum vokasi, dan peringkat berita terbanyak dibaca di SMK Negeri 1 Adiwerna.",
};

export default function BeritaPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F0F7FE]" />}>
      <BeritaClient />
    </Suspense>
  );
}
