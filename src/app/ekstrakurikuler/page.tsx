import type { Metadata } from "next";
import { Suspense } from "react";
import { EkstrakurikulerClient } from "@/features/ekstrakurikuler/EkstrakurikulerClient";

export const metadata: Metadata = {
  title: "Ekstrakurikuler & Organisasi Siswa",
  description:
    "Profil pembinaan OSIS (OSSAKA), Pramuka Penegak, Paskibra, PMR, Pecinta Alam, KIR & Robotika, Rohis, serta olahraga prestasi dan seni budaya di SMK Negeri 1 Adiwerna.",
};

export default function EkstrakurikulerPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F0F7FE]" />}>
      <EkstrakurikulerClient />
    </Suspense>
  );
}
