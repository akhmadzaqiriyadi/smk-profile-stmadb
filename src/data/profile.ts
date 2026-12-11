import type {
  SchoolAward,
  SchoolIdentityRow,
  SchoolStat,
  StaffDirectoryGroup,
} from "./types";

export const SCHOOL_STATS: SchoolStat[] = [
  {
    id: "pendidik",
    value: 173,
    label: "Tenaga Pendidik",
    sublabel: "Guru Produktif, Adaptif & Normatif",
    badgeText: "Pendidik & Pengajar Aktif",
    variant: "solar",
  },
  {
    id: "kependidikan",
    value: 33,
    label: "Tenaga Kependidikan",
    sublabel: "Staf Tata Usaha, Laboran & Teknisi",
    variant: "paper",
  },
  {
    id: "rombel",
    value: 72,
    label: "Rombel",
    sublabel: "Rombongan Belajar Aktif",
    variant: "paper",
  },
  {
    id: "dudi",
    value: 313,
    label: "Mitra Industri",
    sublabel: "10+ Kelas Industri & BKK",
    variant: "obsidian",
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Profil & Program",
    links: [
      { label: "Tentang Kami", href: "/profil/#tentang-kami" },
      { label: "Identitas Sekolah", href: "/profil/#identitas-sekolah" },
      { label: "Visi Misi Sekolah", href: "/profil/#visi-misi" },
      { label: "Struktur Organisasi", href: "/profil/#struktur-organisasi" },
      { label: "Sambutan Kepala Sekolah", href: "/profil/#sambutan" },
    ],
  },
  {
    heading: "Bidang ADB & BKK",
    links: [
      { label: "Bidang Akademik", href: "/bidang-adb/#akademik" },
      { label: "Bidang Kesiswaan", href: "/bidang-adb/#kesiswaan" },
      { label: "Bidang Humas & DUDI", href: "/bidang-adb/#humas" },
      { label: "Bidang Sarana Prasarana", href: "/bidang-adb/#sarpras" },
      { label: "Bursa Kerja Khusus (BKK)", href: "/bkk/" },
      { label: "Tracer Study Alumni", href: "/bkk/#tracer-study" },
    ],
  },
  {
    heading: "Informasi Sekolah",
    links: [
      { label: "Berita & Publikasi", href: "/berita/" },
      { label: "Ekstrakurikuler", href: "/ekstrakurikuler/" },
      { label: "Penghargaan Sekolah", href: "/profil/#penghargaan" },
      { label: "Program Keahlian", href: "/program-keahlian/" },
      { label: "Kontak Kami", href: "/#kontak" },
    ],
  },
];

export const PROFIL_JUMP_LINKS = [
  { id: "tentang-kami", label: "Tentang Kami" },
  { id: "identitas-sekolah", label: "Identitas Sekolah" },
  { id: "visi-misi", label: "Visi Misi Sekolah" },
  { id: "sambutan", label: "Sambutan Kepala Sekolah" },
  { id: "struktur-organisasi", label: "Struktur Organisasi" },
  { id: "penghargaan", label: "Penghargaan Sekolah" },
  { id: "guru-staff", label: "Profil Guru & Staff" },
  { id: "karya-lagu", label: "Karya Lagu" },
] as const;

export const PROFIL_METRICS = [
  { value: "1978", label: "Tahun Berdiri Sekolah", highlight: false },
  { value: "± 5 Ha", label: "Luas Kampus Adiwerna", highlight: true },
  { value: "30%", label: "Zona Konservasi Hijau", highlight: false },
] as const;

export const SCHOOL_IDENTITY_ROWS: SchoolIdentityRow[] = [
  { label: "Nama Satuan Pendidikan", value: "SMK Negeri 1 Adiwerna" },
  { label: "NPSN", value: "20325261", highlight: true },
  { label: "Alamat Kampus", value: "Jl. Raya II, PO Box 24, Adiwerna, Kab. Tegal 52194" },
  { label: "Telepon & Pos-el", value: "(0283) 443768  ·  mail@smkn1adw.sch.id" },
  { label: "Predikat Lingkungan", value: "ASEAN Eco School & Adiwiyata Mandiri" },
];

export const SCHOOL_VISION =
  "“Menjadi pusat pengembangan sumber daya manusia yang berakhlak mulia, terampil, mandiri, profesional serta memiliki kepedulian terhadap perlindungan dan pengelolaan lingkungan.”";

export const SCHOOL_MISSIONS: { num: string; text: string }[] = [
  {
    num: "01",
    text: "Pembinaan kegiatan keagamaan untuk mewujudkan warga sekolah berakhlak mulia.",
  },
  {
    num: "02",
    text: "Mengembangkan iklim belajar berwawasan lingkungan, global, dan berbudi luhur.",
  },
  {
    num: "03",
    text: "Pendidikan kejuruan yang sejuk, nyaman, dan unggul sesuai tuntutan dunia kerja.",
  },
  {
    num: "04",
    text: "Memberdayakan seluruh potensi sekolah dalam rangka pelayanan prima kepada siswa & masyarakat.",
  },
  {
    num: "05",
    text: "Meningkatkan peran serta aktif masyarakat & dunia industri dalam pendidikan kejuruan.",
  },
  {
    num: "06",
    text: "Penataan kawasan secara berkelanjutan menuju SMK Negeri 1 Adiwerna sebagai sekolah konservasi.",
  },
];

export const HEADMASTER_MESSAGE = {
  name: "Joko Pramono, S.Pd., M.Ds.",
  role: "Kepala SMK Negeri 1 Adiwerna  ·  Ketua MKKS Kab. Tegal",
  photo: "/images/kepsek-joko.jpg",
  heading: "Membangun Generasi Terampil yang Menjaga Kelestarian Lingkungan.",
  body: "Assalamu’alaikum warahmatullahi wabarakatuh. SMK Negeri 1 Adiwerna berkomitmen mendidik generasi teknik yang adaptif terhadap perkembangan teknologi industri melalui tujuh program keahlian, unit Teaching Factory, serta kemitraan bersama 313 mitra industri — beriringan dengan pembentukan karakter peduli lingkungan sebagai Sekolah Adiwiyata Mandiri dan ASEAN Eco School.",
  footerNote: "Sambutan Resmi Pimpinan Satuan Pendidikan  ·  Kabupaten Tegal, Jawa Tengah",
};

export const ORG_WAKA_LIST = [
  { title: "Waka Bidang Akademik", subtitle: "Kurikulum, Jadwal & Evaluasi eRapor" },
  { title: "Waka Bidang Kesiswaan", subtitle: "Tata Tertib, Ekstrakurikuler & LKS" },
  { title: "Waka Humas & Industri", subtitle: "313 Mitra DUDI, PKL & Bursa Kerja Khusus" },
  { title: "Waka Sarana Prasarana", subtitle: "Bengkel Praktik & Konservasi Sekolah" },
];

export const ORG_UNIT_LIST = [
  { title: "7 Ketua Program Keahlian", subtitle: "DPIB · TE · TK · TM · TPFL · TO · TJKT" },
  { title: "Unit Teaching Factory & BKK", subtitle: "Produksi Praktik Industri & Penyaluran Lulusan" },
  { title: "Tim Pendidik & Staff Sekolah", subtitle: "173 Tenaga Pendidik · 33 Tenaga Kependidikan" },
];

export const SCHOOL_AWARDS: SchoolAward[] = [
  {
    id: "asean-eco",
    meta: "2019  ·  TINGKAT ASEAN",
    title: "ASEAN Eco School",
    description:
      "Satu-satunya SMK di Indonesia peraih predikat sekolah berwawasan lingkungan tingkat ASEAN.",
    featured: true,
  },
  {
    id: "adiwiyata-mandiri",
    meta: "NASIONAL  ·  KLHK RI",
    title: "Adiwiyata Mandiri",
    description:
      "Pengakuan atas konsistensi konservasi kawasan hijau, kolam ekosistem, dan budaya peduli lingkungan.",
  },
  {
    id: "adiwiyata-nasional",
    meta: "NASIONAL  ·  KLHK RI",
    title: "Adiwiyata Nasional",
    description:
      "Penghargaan pengelolaan lingkungan hidup sekolah berwawasan hijau tingkat nasional.",
  },
  {
    id: "mars-smk",
    meta: "NASIONAL  ·  KARYA LAGU",
    title: "Mars SMK Nasional",
    description:
      "Penghargaan nasional Mars SMK yang memperkuat karakter dan kebanggaan vokasi pelajar Indonesia.",
  },
];

export const STAFF_DIRECTORY: StaffDirectoryGroup[] = [
  { code: "DPIB", title: "Guru Produktif DPIB", group: "Kejuruan" },
  { code: "TE", title: "Guru Produktif Teknik Elektro", group: "Kejuruan" },
  { code: "TK", title: "Guru Produktif Ketenagalistrikan", group: "Kejuruan" },
  { code: "TM", title: "Guru Produktif Teknik Mesin", group: "Kejuruan" },
  { code: "TPFL", title: "Guru Produktif Pengelasan & Fabrikasi", group: "Kejuruan" },
  { code: "TO", title: "Guru Produktif Teknik Otomotif", group: "Kejuruan" },
  { code: "TJKT", title: "Guru Produktif Jaringan Komputer", group: "Kejuruan" },
  { code: "UMUM", title: "Guru Normatif & Adaptif", group: "Umum" },
  { code: "STAFF", title: "Tim Staff Tata Usaha & Laboran", group: "Umum" },
];

export const SCHOOL_MEDIA = {
  marsAudioSrc: "/audio/mars-smk-nasional.mp3",
  marsTitle: "Mars SMK Nasional (SMK Bisa SMK Hebat)",
  marsArtist: "Andante Music Production · Audio Resmi",
  marsDurationSeconds: 138,
  profileVideoSrc: "/video/profil-smkn1-adiwerna.mp4",
  profileVideoPoster: "/images/hero-smkn1adw.jpg",
  profileVideoTitle: "Profil Sekolah Sehat | SMK Negeri 1 Adiwerna",
  profileVideoChannel: "ADBtv · SMK Negeri 1 Adiwerna",
} as const;

export const SCHOOL_CONTACT = {
  eyebrow: "Kontak Resmi  ·  SMK Negeri 1 Adiwerna",
  headline: "Hubungi Sekretariat &",
  headlineLine2: "Kunjungi Kampus.",
  subcopy:
    "Layanan informasi pendaftaran peserta didik, kemitraan kelas industri DUDI, Bursa Kerja Khusus (BKK), dan administrasi tata usaha.",
  address:
    "Jl. Raya II, PO BOX 24, Desa Pesarean, Kec. Adiwerna, Kab. Tegal 52194",
  phone: "(0283) 443768  ·  Senin–Jumat, 07.00–15.30 WIB",
  email: "info@smkn1adiwerna.sch.id",
  units: "Tata Usaha · Humas DUDI · Bursa Kerja Khusus (BKK)",
  mapsUrl:
    "https://maps.google.com/?q=-6.9221,109.1255+(SMK+Negeri+1+Adiwerna)",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-6.9221,109.1255+(SMK%20Negeri%201%20Adiwerna)&t=&z=16&ie=UTF8&iwloc=&output=embed",
  coordinatesLabel: "-6.9221° S, 109.1255° E",
  topics: [
    "Informasi PPDB",
    "Kemitraan & PKL",
    "BKK & Tracer Study",
    "Tata Usaha / Umum",
  ],
  ledgerRows: [
    {
      key: "Alamat Kampus",
      value:
        "Jl. Raya II, PO BOX 24, Desa Pesarean, Kec. Adiwerna, Kab. Tegal 52194",
      highlight: false,
    },
    {
      key: "Telepon & Jam Layanan",
      value: "(0283) 443768  ·  Senin–Jumat, 07.00–15.30 WIB",
      highlight: false,
    },
    {
      key: "Surel Elektronik",
      value: "info@smkn1adiwerna.sch.id",
      highlight: true,
    },
    {
      key: "Unit Layanan Sekolah",
      value: "Tata Usaha · Humas DUDI · Bursa Kerja Khusus (BKK)",
      highlight: false,
    },
  ],
} as const;
