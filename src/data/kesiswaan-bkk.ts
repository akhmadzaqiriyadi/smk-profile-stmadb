import type {
  BkkBmwPillar,
  BkkPipelineStep,
  BkkRecruitmentTrack,
  EkskulAchievementCard,
  EkskulCluster,
  EkskulHighlightRow,
  EkskulUnit,
} from "./types";

export const EXTRACURRICULAR_LIST: string[] = [
  "Pramuka Penegak",
  "Paskibra",
  "Palang Merah Remaja (PMR)",
  "Pecinta Alam (PA)",
  "Karya Ilmiah Remaja (KIR) & Robotika",
  "Rohani Islam (Rohis)",
  "Olahraga Prestasi & Seni Budaya",
];

export const EKSKUL_CLUSTERS: EkskulCluster[] = [
  "Semua",
  "Kepemimpinan",
  "Kemanusiaan & Alam",
  "Sains & Inovasi",
  "Seni & Olahraga",
];

export const EKSKUL_HIGHLIGHT_ROWS: EkskulHighlightRow[] = [
  {
    key: "ORGANISASI INTI",
    title: "OSIS SMKN 1 Adiwerna (OSSAKA) & MPK",
    description:
      "Penggerak agenda MPLS, peringatan HUT sekolah, serta Program Roots anti-perundungan.",
  },
  {
    key: "JADWAL PEMBINAAN",
    title: "Senin–Sabtu · Sepulang Jam Praktik Bengkel",
    description:
      "Dijadwalkan bergiliran pukul 14.00–17.00 WIB agar tidak bentrok dengan jadwal bengkel dan PKL.",
  },
  {
    key: "KOMPETISI & PRESTASI",
    title: "Krenova, O2SN, FLS2N, LKS & PMI Daerah",
    description:
      "Didampingi pembina internal serta pelatih eksternal bersertifikat per bidang minat.",
  },
  {
    key: "ECO SCHOOL ACT",
    title: "Gerakan Konservasi & Lingkungan Hidup",
    description:
      "Tukar botol plastik menjadi bibit tanaman, pengelolaan kompos, dan kampanye bebas plastik.",
  },
];

export const EKSKUL_DIRECTORY: EkskulUnit[] = [
  {
    num: "01",
    name: "Pramuka Penegak",
    cluster: "Kepemimpinan",
    schedule: "JUMAT · 14.00 WIB",
    description:
      "Kepramukaan wajib, latihan kepemimpinan penegak, serta bakti masyarakat Gudep SMKN 1 Adiwerna.",
  },
  {
    num: "02",
    name: "Paskibra",
    cluster: "Kepemimpinan",
    schedule: "RABU & SABTU · 15.30",
    description:
      "Pelatihan baris-berbaris (PBB), tata upacara bendera, dan seleksi pasukan pengibar tingkat kabupaten.",
  },
  {
    num: "03",
    name: "Palang Merah Remaja (PMR)",
    cluster: "Kemanusiaan & Alam",
    schedule: "KAMIS · 15.30 WIB",
    description:
      "Pelayanan UKS Sekolah Sehat, pertolongan pertama, donor darah PMI, dan kesiapsiagaan bencana.",
  },
  {
    num: "04",
    name: "Pecinta Alam (PA)",
    cluster: "Kemanusiaan & Alam",
    schedule: "SABTU · 08.00 WIB",
    description:
      "Konservasi kawasan Eco School, navigasi alam bebas, penghijauan hutan kota, dan edukasi lingkungan.",
  },
  {
    num: "05",
    name: "KIR & Robotika",
    cluster: "Sains & Inovasi",
    schedule: "SELASA & KAMIS · 15.30",
    description:
      "Riset terapan Krenova, otomasi mikrokontroler, IoT, serta prototipe inovasi vokasi (AQUMOS).",
  },
  {
    num: "06",
    name: "Rohani Islam (Rohis)",
    cluster: "Kepemimpinan",
    schedule: "JUMAT · 13.00 WIB",
    description:
      "Pembinaan keagamaan, kajian pelajar, tilawah, hadrah, dan peringatan hari besar Islam di Masjid kampus.",
  },
  {
    num: "07",
    name: "Olahraga Prestasi & Seni Budaya",
    cluster: "Seni & Olahraga",
    schedule: "SENIN & RABU · 15.30",
    description:
      "Futsal, bola basket, voli, pencak silat, serta seni tari tradisional, paduan suara, dan seni mural.",
  },
];

export const EKSKUL_ACHIEVEMENTS: EkskulAchievementCard[] = [
  {
    id: "kir-aqumos",
    eyebrow: "INOVASI & KIR",
    title: "Top 3 SMK Inclusive Innovation & Krenova",
    description:
      "Tim riset siswa merancang prototipe AQUMOS dan mendominasi ajang Krenova Kabupaten Tegal.",
    footerTag: "TINGKAT NASIONAL & DAERAH",
  },
  {
    id: "mural-pmr",
    eyebrow: "SENI & KEMANUSIAAN",
    title: "Juara 1 Mural & Donor Darah PMI",
    description:
      "Tim Mural menjuarai kompetisi SMA/SMK/MA se-Kabupaten Tegal, sementara PMR aktif menggelar bakti sosial dan donor darah PMI.",
    footerTag: "PMR & SENI BUDAYA AKTIF",
    featured: true,
  },
  {
    id: "eco-roots",
    eyebrow: "ECO SCHOOL & ROOTS",
    title: "Gerakan Konservasi & Sekolah Aman",
    description:
      "Aksi tukar botol plastik menjadi bibit tanaman bersama OSIS & PA serta penguatan Program Roots anti-perundungan.",
    footerTag: "ASEAN ECO SCHOOL · ISO 14001",
  },
];

export const BKK_PIPELINE_STEPS: BkkPipelineStep[] = [
  {
    num: "01",
    title: "Registrasi & Pemetaan Kompetensi Siswa",
    description:
      "Pendataan calon alumni kelas XII dan alumni lintas angkatan sesuai bidang keahlian.",
  },
  {
    num: "02",
    title: "Pembekalan Psikotes & Verifikasi Sertifikasi KKNI",
    description:
      "Latihan tes potensi akademik, wawancara kerja, serta bukti kompetensi LSP-P1 / kelas industri.",
  },
  {
    num: "03",
    title: "Tes Seleksi & Wawancara HRD Mitra di Kampus",
    description:
      "Pelaksanaan tes tulis, praktik kejuruan, dan interview perusahaan mitra langsung di aula sekolah.",
  },
  {
    num: "04",
    title: "Penempatan Kerja & Monitoring Tracer Study",
    description:
      "Pendampingan kontrak kerja awal hingga pelaporan status alumni ke basis data BKK.",
  },
];

export const BKK_RECRUITMENT_TRACKS: BkkRecruitmentTrack[] = [
  {
    cluster: "ALAT BERAT & OTOMOTIF",
    partners: "PT Komatsu Indonesia, Mitsubishi Motors & Grup Astra",
    roles:
      "Mekanik alat berat, operator produksi manufaktur, dan teknisi servis kendaraan ringan.",
    majors: "TM · TO · TPFL",
  },
  {
    cluster: "MANUFAKTUR & FABRIKASI LOGAM",
    partners: "PT Barata Indonesia & Industri Pengecoran / Konstruksi",
    roles:
      "Welder bersertifikat (SMAW/MIG/TIG), operator CNC bubut, dan drafter CAD/BIM.",
    majors: "TPFL · TM · DPIB",
  },
  {
    cluster: "TELEKOMUNIKASI & INFRASTRUKTUR IT",
    partners: "PT Telkom Indonesia, Citranet & Mitra Fiber Optik",
    roles:
      "Teknisi jaringan fiber optik, operator NOC, helpdesk, dan administrasi server Linux.",
    majors: "TJKT · TE",
  },
  {
    cluster: "ELEKTRONIKA, AUDIO & KELISTRIKAN",
    partners: "PT TOA Galva Industries, Btech & Mitra Panel Industri",
    roles:
      "Teknisi elektronika audio, maintenance kelistrikan gedung, dan otomasi industri PLC.",
    majors: "TE · TK",
  },
];

export const BKK_HRD_CONTACT = {
  eyebrow: "UNTUK PERUSAHAAN & HRD MITRA",
  title: "Fasilitasi Tes Rekrutmen di Kampus Adiwerna",
  description:
    "Mitra DUDI dapat menjadwalkan presentasi perusahaan, psikotes, dan wawancara kandidat langsung bersama tim BKK.",
  email: "humascall@gmail.com",
  phone: "(0283) 443768 · Sekretariat BKK",
  facilities: "Aula Seleksi, Lab & Ruang HRD",
} as const;

export const BKK_BMW_PILLARS: BkkBmwPillar[] = [
  {
    code: "B",
    eyebrow: "B · BEKERJA DI INDUSTRI",
    title: "Penyerapan 313 Mitra DUDI",
    description:
      "Manufaktur, otomotif, konstruksi, kelistrikan, dan TIK skala nasional/global.",
  },
  {
    code: "M",
    eyebrow: "M · MELANJUTKAN STUDI",
    title: "Politeknik Vokasi & Perguruan Tinggi",
    description:
      "Pendidikan lanjutan teknik terapan, sarjana terapan, dan akademi negeri.",
  },
  {
    code: "W",
    eyebrow: "W · WIRAUSAHA MANDIRI",
    title: "Wirausaha & Sertifikasi LSP-P3 Membiska",
    description:
      "Usaha bengkel mandiri, jasa desain konstruksi, dan layanan teknologi tepat guna.",
  },
];
