import type {
  AdbAchievementHighlight,
  AdbCalendarPeriod,
  AdbDisciplineRule,
  AdbDivision,
  AdbFacilityBlock,
  AdbHumasCard,
  AdbHumasMetric,
  AdbUniformRule,
  IndustryPartner,
} from "./types";

export const ADB_DIVISIONS: AdbDivision[] = [
  {
    id: "akademik",
    title: "Bidang Akademik",
    railSummary: "Kalender pendidikan, eRapor sekolah, dan penjadwalan bengkel.",
    showcaseTitle: "Pengelolaan Kurikulum & Jadwal Praktik Bengkel",
    showcaseDesc:
      "Sinkronisasi kurikulum kejuruan bersama mitra industri, administrasi eRapor terintegrasi, dan penjadwalan laboratorium praktik tujuh kompetensi keahlian.",
    showcaseImage: "/images/news-workshop.jpg",
  },
  {
    id: "kesiswaan",
    title: "Bidang Kesiswaan",
    railSummary:
      "Ketentuan seragam, tata tertib peserta didik, prestasi, dan ekstrakurikuler.",
    showcaseTitle: "Pembinaan Karakter, Tata Tertib & Ekstrakurikuler",
    showcaseDesc:
      "Pengembangan minat dan bakat pelajar melalui Pramuka, Paskibra, PMR, Pecinta Alam, Robotika/KIR, serta pembinaan kontingen LKS tingkat provinsi dan nasional.",
    showcaseImage: "/images/news-bakti.jpg",
  },
  {
    id: "humas",
    title: "Bidang Humas & Industri",
    railSummary:
      "Kerjasama 313 mitra industri, 10+ program kelas industri, dan unit Teaching Factory.",
    showcaseTitle: "Program Kelas Industri & Bursa Kerja Khusus",
    showcaseDesc:
      "Kolaborasi pendidikan kejuruan bersama mitra industri untuk memfasilitasi praktik kerja lapangan dan penempatan kerja lulusan.",
    showcaseImage: "/images/hero-smkn1adw.jpg",
  },
  {
    id: "sarpras",
    title: "Bidang Sarana Prasarana",
    railSummary: "Pemeliharaan lab praktik, bengkel, dan Asean Eco School.",
    showcaseTitle: "Fasilitas Bengkel Terpadu & Asean Eco School",
    showcaseDesc:
      "Perawatan berkala mesin CNC, peralatan praktik pengelasan, laboratorium jaringan, serta pengelolaan lingkungan sekolah berwawasan ekologis Asean Eco School.",
    showcaseImage: "/images/news-kampus.jpg",
  },
];

export const INDUSTRY_PARTNERS: IndustryPartner[] = [
  {
    id: "komatsu",
    name: "PT Komatsu Indonesia",
    role: "Kelas Industri Alat Berat & Pemesinan",
    src: "/partners/partner-komatsu.png",
    width: 600,
    height: 119,
  },
  {
    id: "mitsubishi",
    name: "Mitsubishi Motors",
    role: "Kemitraan Teknologi Otomotif",
    src: "/partners/partner-mitsubishi.png",
    width: 600,
    height: 155,
  },
  {
    id: "redhat",
    name: "Red Hat Academy",
    role: "Kurikulum Administrasi Sistem Linux & Cloud",
    src: "/partners/partner-redhat.png",
    width: 400,
    height: 94,
  },
  {
    id: "telkom",
    name: "Telkom Indonesia",
    role: "Kemitraan Telekomunikasi & Fiber Optic",
    src: "/partners/partner-telkom.png",
    width: 500,
    height: 200,
  },
  {
    id: "toa",
    name: "PT TOA Galva Industries",
    role: "Kelas Industri Audio & Sistem Elektronika",
    src: "/partners/partner-toa.png",
    width: 120,
    height: 188,
  },
  {
    id: "barata",
    name: "PT Barata Indonesia",
    role: "Kemitraan Manufaktur & Fabrikasi Logam",
    src: "/partners/partner-barata.png",
    width: 309,
    height: 156,
  },
  {
    id: "btech",
    name: "Boer Technology (BTECH)",
    role: "Infrastruktur Cloud, Linux & DevOps",
    src: "/partners/partner-btech.png",
    width: 603,
    height: 200,
  },
  {
    id: "citranet",
    name: "Citranet (PT Jembatan Citra Nusantara)",
    role: "Kemitraan ISP & Jaringan Komputer",
    src: "/partners/partner-citranet.png",
    width: 488,
    height: 200,
  },
  {
    id: "mitramapan",
    name: "Mitra Mapan",
    role: "Kemitraan Teknologi Informasi & Industri",
    src: "/partners/partner-mitramapan.png",
    width: 311,
    height: 200,
  },
  {
    id: "nkp",
    name: "NKP",
    role: "Mitra Dunia Usaha & Penyaluran Lulusan BKK",
    src: "/partners/partner-nkp.png",
    width: 150,
    height: 185,
  },
];

export const ADB_KALENDER_PENDIDIKAN: AdbCalendarPeriod[] = [
  {
    period: "JULI – DESEMBER",
    title: "Semester Gasal, MPLS & Pemetaan Kelas Industri",
    summary: "Penetapan jadwal blok praktik bengkel & pembekalan PKL kelas XI–XII.",
  },
  {
    period: "OKT – DESEMBER",
    title: "Penilaian Akhir Semester & Pemberangkatan PKL",
    summary: "Evaluasi teori kejuruan & penerjunan siswa ke 313 mitra DUDI.",
  },
  {
    period: "JANUARI – MARET",
    title: "Uji Kompetensi Keahlian (UKK) & Sertifikasi LSP-P1",
    summary: "Asesmen kompetensi profesi berbasis KKNI di Tempat Uji Kompetensi.",
  },
  {
    period: "APRIL – JUNI",
    title: "Penilaian Akhir Tahun, Kelulusan & Kenaikan Kelas",
    summary: "Pengolahan rapor digital, pelepasan kelas XII & penelusuran lulusan.",
  },
];

export const ADB_ERAPOR_PORTAL = {
  eyebrow: "SISTEM PENILAIAN DIGITAL TERINTEGRASI",
  title: "Portal eRapor SMK Negeri 1 Adiwerna",
  description:
    "Pelaporan hasil belajar teori kejuruan, capaian praktik bengkel, dan Projek Penguatan Profil Pelajar Pancasila (P5) yang terhubung dengan Dapodik sekolah.",
  portalUrl: "https://eraport.smkn1adw.sch.id/",
  hostLabel: "eraport.smkn1adw.sch.id",
  curriculum: "Kurikulum Merdeka · Fase E & Fase F (3 Tahun)",
  users: "Guru Produktif, Wali Kelas, Siswa & Orang Tua",
  note: "Terintegrasi Dapodik Kemendikdasmen",
} as const;

export const ADB_UNIFORM_RULES: AdbUniformRule[] = [
  {
    day: "SENIN – SELASA",
    title: "Seragam OSIS Putih Abu-Abu",
    note: "Dasi, topi upacara, sabuk & atribut lokasi sekolah.",
  },
  {
    day: "RABU",
    title: "Seragam Identitas Kejuruan",
    note: "Kemeja identitas program keahlian & celana/rok rapi.",
  },
  {
    day: "KAMIS",
    title: "Seragam Batik Khas Adiwerna",
    note: "Batik identitas sekolah dengan sepatu hitam standar.",
  },
  {
    day: "JUMAT",
    title: "Seragam Pramuka Penegak",
    note: "Setelan Pramuka lengkap Gudep SMKN 1 Adiwerna.",
  },
  {
    day: "PRAKTIK BENGKEL",
    title: "Wearpack & Safety Shoes (K3)",
    note: "Wajib digunakan selama praktikum lab dan bengkel.",
  },
];

export const ADB_DISCIPLINE_RULES: AdbDisciplineRule[] = [
  {
    index: "01",
    title: "Kehadiran & Ketepatan Waktu",
    note: "Hadir di kampus sebelum 07.00 WIB, tertib apel & KBM.",
  },
  {
    index: "02",
    title: "Penampilan & Etika Pelajar",
    note: "Rambut rapi standar bengkel, santun & tanpa atribut luar.",
  },
  {
    index: "03",
    title: "Keselamatan Kerja (K3 & SOP)",
    note: "Memakai APD lengkap & menaati SOP mesin/laboratorium.",
  },
  {
    index: "04",
    title: "Eco School & Bebas Sampah Plastik",
    note: "Menjaga kebersihan area konservasi Asean Eco School.",
  },
  {
    index: "05",
    title: "Program Roots Anti-Perundungan",
    note: "Menjaga iklim belajar aman, inklusif & saling menghargai.",
  },
];

export const ADB_ACHIEVEMENT_HIGHLIGHTS: AdbAchievementHighlight[] = [
  {
    tag: "LKS NASIONAL XXIX",
    title: "Delegasi Jawa Tengah — Metrology",
    note: "Mewakili Jateng pada 45 mata lomba vokasi nasional.",
  },
  {
    tag: "ASEAN ECO SCHOOL 2019",
    title: "Penghargaan Lingkungan Tingkat ASEAN",
    note: "Satu-satunya SMK Indonesia peraih predikat Asean Eco School.",
  },
  {
    tag: "INOVASI & KRENOVA",
    title: "Top 3 SMK Inclusive Innovation (AQUMOS)",
    note: "Serta dominasi juara Krenova Kab. Tegal & riset terapan siswa.",
  },
  {
    tag: "LKS & SENI KAB. TEGAL",
    title: "Juara IT Networking, Welding & Mural",
    note: "Juara LKS Teknik Otomotif, Jaringan & Juara 1 Lukis Mural.",
  },
];

export const ADB_HUMAS_METRICS: AdbHumasMetric[] = [
  { value: "313", label: "Mitra Industri DUDI", accent: true },
  { value: "10+", label: "Kelas Industri Aktif" },
  { value: "7 Unit", label: "Teaching Factory" },
];

export const ADB_HUMAS_CARDS: AdbHumasCard[] = [
  {
    id: "kerjasama-dudi",
    tag: "01 · KERJASAMA DUDI",
    title: "Penyelarasan Kurikulum & PKL Industri",
    description:
      "Kolaborasi 8+i bersama 313 perusahaan nasional dan regional untuk sinkronisasi modul ajar, magang guru, dan Praktik Kerja Lapangan (PKL).",
    subLabel: "MITRA UTAMA TERVERIFIKASI",
    partnersText:
      "PT Komatsu Indonesia · Mitsubishi Motors · PT Barata Indonesia · PT Telkom Indonesia · TOA Galva · Citranet · Btech · NKP · Mitra Mapan",
  },
  {
    id: "kelas-industri",
    tag: "02 · KELAS INDUSTRI (10+)",
    title: "Pembinaan Standar Perusahaan Mitra",
    description:
      "Kelas khusus dengan kurikulum langsung dari instruktur industri dan sertifikasi kompetensi KKNI / internasional.",
    rows: [
      "Red Hat Academy & Fiber Optik (TJKT)",
      "Komatsu & Permesinan CNC (TM / TPFL)",
      "Mitsubishi, Daihatsu & Hino Class (TO)",
    ],
    featured: true,
  },
  {
    id: "tefa",
    tag: "03 · TEACHING FACTORY (TEFA)",
    title: "Unit Produksi & Layanan Bengkel Sekolah",
    description:
      "Pembelajaran berbasis produksi barang dan jasa nyata berstandar mutu industri untuk melatih etos kerja siswa.",
    rows: [
      "Permesinan CNC & Fabrikasi Logam (TM/TPFL)",
      "Servis Berkala & Kelistrikan Kendaraan (TO)",
      "Instalasi Jaringan, Server & CAD/BIM (TJKT/DPIB)",
    ],
  },
];

export const ADB_SARPRAS_FACILITIES: AdbFacilityBlock[] = [
  {
    code: "01 · BENGKEL PRAKTIK KEJURUAN",
    description:
      "Workshop CNC & bubut (TM), las SMAW/MIG/TIG (TPFL), chasis & engine otomotif (TO).",
  },
  {
    code: "02 · LAB KOMPUTER & JARINGAN",
    description:
      "Red Hat Server Lab, Mikrotik & Fiber Optik (TJKT), Studio CAD/BIM (DPIB) & Lab PLC (TE/TK).",
  },
  {
    code: "03 · GEDUNG TUK & LSP-P1",
    description:
      "Tempat Uji Kompetensi terakreditasi BNSP untuk sertifikasi profesi lulusan kelas XII.",
  },
  {
    code: "04 · STUDIO ADBTV & AULA SEKOLAH",
    description:
      "Studio siaran digital ADBtv, ruang perpustakaan, serta aula rapat & in-house training.",
  },
  {
    code: "05 · KAWASAN ECO SCHOOL 30%",
    description:
      "Hutan kota sekolah, 2 kolam konservasi ekosistem, bank sampah & unit kompos terpadu.",
  },
  {
    code: "06 · SPORT CENTER, MASJID & UKS",
    description:
      "Lapangan olahraga terpadu, Masjid sekolah, ruang UKS Sekolah Sehat & kantin higienis.",
  },
];




