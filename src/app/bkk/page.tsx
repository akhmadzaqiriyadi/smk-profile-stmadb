import type { Metadata } from "next";
import { Suspense } from "react";
import { BkkClient } from "@/features/bkk/BkkClient";

export const metadata: Metadata = {
  title: "Bursa Kerja Khusus (BKK) & Tracer Study",
  description:
    "Layanan penyaluran kerja lulusan SMK Negeri 1 Adiwerna bersama 313 mitra DUDI, agenda rekrutmen perusahaan di kampus, dan survei Tracer Study alumni (BMW).",
};

export default function BkkPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F0F7FE]" />}>
      <BkkClient />
    </Suspense>
  );
}
