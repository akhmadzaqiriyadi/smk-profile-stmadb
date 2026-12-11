import type { Metadata } from "next";

export const SITE_URL = "https://smkn1adw.sch.id";

export const BASE_METADATA: Metadata = {
  title: {
    default: "SMK Negeri 1 Adiwerna — Pendidikan Vokasi Unggul Berbudaya Industri",
    template: "%s · SMK Negeri 1 Adiwerna",
  },
  description:
    "Profil resmi SMK Negeri 1 Adiwerna (STMADB) Kabupaten Tegal. Menyelenggarakan tujuh program keahlian teknik, pembelajaran praktik bengkel, Teaching Factory, serta kemitraan bersama dunia usaha dan dunia industri.",
  keywords: [
    "SMK Negeri 1 Adiwerna",
    "SMKN 1 Adiwerna",
    "STMADB",
    "SMK Kabupaten Tegal",
    "Pendidikan Vokasi",
    "Program Keahlian Teknik",
    "Bursa Kerja Khusus",
  ],
  openGraph: {
    title: "SMK Negeri 1 Adiwerna — Kabupaten Tegal",
    description:
      "Menyelenggarakan pendidikan kejuruan pada tujuh program keahlian teknik melalui praktik bengkel, Teaching Factory, dan kemitraan DUDI.",
    type: "website",
    locale: "id_ID",
  },
};

export function buildSchoolJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "SMK Negeri 1 Adiwerna",
    alternateName: "STMADB",
    url: SITE_URL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Raya II PO Box 24 Adiwerna",
      addressLocality: "Kabupaten Tegal",
      addressRegion: "Jawa Tengah",
      postalCode: "52194",
      addressCountry: "ID",
    },
    inLanguage: "id-ID",
  };
}
