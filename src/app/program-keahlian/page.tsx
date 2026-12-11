import { Suspense } from "react";
import type { Metadata } from "next";
import { ProgramKeahlianClient } from "@/features/program-keahlian/ProgramKeahlianClient";

export const metadata: Metadata = {
  title: "Program Keahlian",
  description:
    "Detail kompetensi keahlian teknik SMK Negeri 1 Adiwerna: DPIB, Teknik Elektro, Teknik Ketenagalistrikan, Teknik Mesin, TPFL, Teknik Otomotif, dan TJKT.",
};

export default function ProgramKeahlianPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F0F7FE]" />}>
      <ProgramKeahlianClient />
    </Suspense>
  );
}
