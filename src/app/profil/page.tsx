import type { Metadata } from "next";
import { ProfilClient } from "@/features/profil/ProfilClient";

export const metadata: Metadata = {
  title: "Profil Sekolah",
  description:
    "Tentang kami, identitas sekolah, visi misi, sambutan kepala sekolah, struktur organisasi, penghargaan ASEAN Eco School & Adiwiyata Mandiri, guru & staff, serta karya lagu SMK Negeri 1 Adiwerna.",
};

export default function ProfilPage() {
  return <ProfilClient />;
}
