import type { Metadata } from "next";
import { Suspense } from "react";
import { BidangAdbClient } from "@/features/bidang-adb/BidangAdbClient";

export const metadata: Metadata = {
  title: "Bidang ADB & Tata Kelola Layanan Sekolah",
  description:
    "Sinergi empat bidang layanan wakil kepala sekolah SMK Negeri 1 Adiwerna: Akademik (Kalender Pendidikan & eRapor), Kesiswaan, Humas & 313 Mitra DUDI, serta Sarana Prasarana kampus 5 hektar.",
};

export default function BidangAdbPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F0F7FE]" />}>
      <BidangAdbClient />
    </Suspense>
  );
}
