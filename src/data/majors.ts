import type { MajorItem } from "./types";

export const MAJORS: MajorItem[] = [
  {
    code: "DPIB",
    index: "01",
    name: "Desain Pemodelan dan Informasi Bangunan",
    cluster: "Teknik Sipil & Arsitektur",
    heroSubheadline: "Perancangan Arsitektur, BIM & Estimasi Konstruksi Sipil.",
    summary:
      "Gambar kerja bangunan CAD 2D/3D, model struktur BIM, hingga hitung RAB proyek sipil.",
    facilities: "Studio CAD & BIM Arsitektur",
    industryPartner: "Mitra Konsultan Perencana & Kontraktor Konstruksi",
    learningModel: "Studio Gambar, Pemetaan Lahan, TeFa & PKL Proyek",
    labTitle: "Studio CAD, BIM & Ukur Tanah DPIB",
    labSubtitle: "Praktikum desain arsitektur 2D/3D, total station, dan perhitungan RAB.",
    labImage: "/images/hero-smkn1adw.jpg",
    curriculumFocus:
      "Lulusan DPIB disiapkan untuk menyusun gambar teknik konstruksi gedung, model digital BIM, dan kalkulasi anggaran biaya bangunan.",
    curriculumNote:
      "Pembelajaran memadukan studio CAD/BIM, praktik survey lapangan, uji kompetensi TUK, serta PKL di konsultan/kontraktor.",
    competencies: [
      "Gambar kerja konstruksi bangunan gedung 2D/3D",
      "Pemodelan informasi bangunan (BIM) & ukur tanah",
      "Perhitungan Rencana Anggaran Biaya (RAB) proyek sipil",
    ],
    curriculumModules: [
      {
        num: "01",
        title: "Gambar Teknik & Konstruksi Bangunan Gedung",
        description:
          "Penyusunan gambar prarencana, detail struktur beton bertulang, serta gambar kerja lengkap CAD.",
      },
      {
        num: "02",
        title: "Building Information Modeling (BIM) 3D",
        description:
          "Pemodelan elemen bangunan digital, visualisasi arsitektur, dan koordinasi data proyek terpadu.",
      },
      {
        num: "03",
        title: "Ilmu Ukur Tanah & Pemetaan Topografi",
        description:
          "Pengoperasian waterpass, theodolite, dan total station untuk pengukuran elevasi serta batas lahan.",
      },
      {
        num: "04",
        title: "Estimasi Biaya Konstruksi (RAB) & Jadwal Kerja",
        description:
          "Analisis harga satuan pekerjaan, perhitungan volume material, serta penyusunan kurva S.",
      },
    ],
    roster: [
      { role: "KETUA PROGRAM KEAHLIAN", name: "Rita Herbawati Riptiana, S.Pd.", featured: true },
      { role: "SEKRETARIS JURUSAN", name: "Absul Baist, S.Pd." },
      { role: "POKJA PRAKERIN / INDUSTRI", name: "Haifaul Gholiyah, S.Pd." },
      { role: "POKJA UP / TEACHING FACTORY", name: "Y. Totok Poerwono, S.Pd." },
      { role: "KEPALA BENGKEL / KETUA TUK", name: "Maofur Rojihi, S.Pd." },
      { role: "ADMIN TUK", name: "Titik Robiah, S.Pd." },
      {
        role: "GURU PRODUKTIF DPIB",
        name: "Drs. Sri Catur CB.  ·  Teguh Priambudi, S.Pd., M.Pd.  ·  Bunawar, S.Pd.",
      },
    ],
    careerProspects: [
      "Drafter Arsitektur & Struktur (CAD/BIM)",
      "Quantity Surveyor & Estimator Proyek",
      "Surveyor Pemetaan & Konstruksi Sipil",
      "Pelaksana Lapangan Teknik Gedung",
    ],
    tefaHighlights: [
      "Jasa gambar kerja bangunan & visualisasi 3D",
      "Pengukuran lahan dan pemetaan topografi",
      "Uji kompetensi TUK kejuruan terstandar",
      "Penempatan PKL konsultan & proyek sipil",
    ],
  },
  {
    code: "TE",
    index: "02",
    name: "Teknik Elektro",
    cluster: "Elektronika & Audio Video",
    heroSubheadline: "Otomasi Kendali Industri, Elektronika Daya & Audio Video.",
    summary:
      "Merakit PCB kendali industri, pemrograman mikrokontroler, dan perangkat audio video.",
    facilities: "Lab Elektronika & Audio Video",
    industryPartner: "Mitra Manufaktur Elektronika & Otomasi Industri",
    learningModel: "Bengkel Elektronika, Kontrol PLC, TeFa & PKL",
    labTitle: "Laboratorium Elektronika Industri & Audio Video",
    labSubtitle: "Fasilitas perakitan PCB, mikrokontroler, serta sistem suara dan video.",
    labImage: "/images/news-kampus.jpg",
    curriculumFocus:
      "Lulusan TE dibentuk untuk menguasai rekayasa rangkaian elektronika, kendali mikrokontroler, dan pemeliharaan sistem audio video.",
    curriculumNote:
      "Mengombinasikan fabrikasi papan rangkaian, pemrograman kontrol tertanam, kalibrasi alat ukur, dan PKL industri.",
    competencies: [
      "Perancangan dan perakitan PCB kendali industri",
      "Pemrograman mikrokontroler serta sistem instrumentasi",
      "Perawatan dan pengujian perangkat audio video",
    ],
    curriculumModules: [
      {
        num: "01",
        title: "Desain Skematik & Fabrikasi PCB Industri",
        description:
          "Perancangan tata letak jalur sirkuit, penyolderan komponen SMD/through-hole, dan uji fungsi.",
      },
      {
        num: "02",
        title: "Pemrograman Mikrokontroler & Sensor Otomasi",
        description:
          "Integrasi mikrokontroler, sensor aktuator, dan antarmuka kendali untuk otomasi terapan.",
      },
      {
        num: "03",
        title: "Sistem Audio, Video & Penguat Sinyal",
        description:
          "Perakitan amplifier, instalasi tata suara profesional, serta diagnostik kerusakan perangkat.",
      },
      {
        num: "04",
        title: "Instrumentasi, Pengukuran & Keselamatan Kerja",
        description:
          "Penggunaan osiloskop, multimeter presisi, kalibrasi sinyal, dan standar K3 elektronika.",
      },
    ],
    roster: [
      { role: "KETUA PROGRAM KEAHLIAN", name: "Drs. Muh. Sholikhin", featured: true },
      { role: "SEKRETARIS JURUSAN", name: "Edo Wahyu Saputro, S.Pd." },
      { role: "POKJA PRAKERIN / INDUSTRI", name: "Rokhit Fatoni, S.Pd." },
      { role: "POKJA UP / TEACHING FACTORY", name: "Teguh Dwi Puji Santoso, S.Pd.T" },
      { role: "KEPALA BENGKEL / LAB", name: "Subhan, ST." },
      { role: "KETUA TUK TE", name: "Safitri Nur Insani, S.Pd." },
      {
        role: "GURU PRODUKTIF TE",
        name: "Moch. Safuan, S.Pd.  ·  Asrul Sani, S.Kom.  ·  Aminudin, S.Pd.  ·  Eny Haryanti, S.Pd.",
      },
    ],
    careerProspects: [
      "Teknisi Otomasi & Instrumentasi Elektronika",
      "Engineering Maintenance PCB & Perangkat",
      "Teknisi Sistem Audio Video & Siaran",
      "Operator Kendali Produksi Elektronika",
    ],
    tefaHighlights: [
      "Perawatan perangkat elektronika & audio instansi",
      "Perakitan modul trainer mikrokontroler",
      "Sertifikasi kompetensi melalui TUK sekolah",
      "Magang kerja di perusahaan manufaktur elektronik",
    ],
  },
  {
    code: "TK",
    index: "03",
    name: "Teknik Ketenagalistrikan",
    cluster: "Energi & Instalasi Tenaga",
    heroSubheadline: "Instalasi Tenaga Listrik, Panel Kontrol & Otomasi PLC.",
    summary:
      "Merancang panel tenaga 3 fasa, instalasi bangunan, dan otomasi mesin berbasis PLC.",
    facilities: "Lab PLC & Instalasi Tenaga",
    industryPartner: "Mitra Kelistrikan Gedung, Panel & Industri",
    learningModel: "Bengkel Instalasi Listrik, Kendali PLC, TeFa & PKL",
    labTitle: "Bengkel Instalasi Tenaga Listrik & Lab PLC",
    labSubtitle: "Praktikum instalasi tegangan rendah 3 fasa, panel kendali motor, dan PLC.",
    labImage: "/images/hero-smkn1adw.jpg",
    curriculumFocus:
      "Lulusan TK menguasai pemasangan instalasi listrik penerangan dan tenaga, perakitan panel kontrol industri, serta pemeliharaan motor listrik.",
    curriculumNote:
      "Praktik berbasis standar PUIL dan K3 ketenagalistrikan menuju sertifikasi TUK dan kesiapan kerja lapangan.",
    competencies: [
      "Instalasi listrik penerangan dan tenaga tiga fasa",
      "Perakitan panel kendali motor listrik berbasis PLC",
      "Pengukuran serta sistem proteksi instalasi tenaga",
    ],
    curriculumModules: [
      {
        num: "01",
        title: "Instalasi Penerangan & Tenaga Listrik Bangunan",
        description:
          "Perencanaan jalur kelistrikan gedung, pembumian (grounding), dan proteksi MCB/ELCB sesuai PUIL.",
      },
      {
        num: "02",
        title: "Panel Kendali Elektromagnetik & Motor 3 Fasa",
        description:
          "Perakitan rangkaian DOL, Star-Delta, serta pengasutan motor induksi di panel kontrol industri.",
      },
      {
        num: "03",
        title: "Sistem Otomasi Terprogram Berbasis PLC",
        description:
          "Pemrograman ladder diagram PLC, inverter VFD, dan integrasi sensor sistem kendali.",
      },
      {
        num: "04",
        title: "Perawatan Peralatan Listrik & K3 Ketenagalistrikan",
        description:
          "Troubleshooting jaringan distribusi tegangan rendah dan penerapan prosedur LOTO/K3.",
      },
    ],
    roster: [
      { role: "KETUA PROGRAM KEAHLIAN", name: "Ummi Rizani, S.Pd., M.Pd.", featured: true },
      { role: "SEKRETARIS JURUSAN", name: "Yuli Irawadi, S.Pd." },
      { role: "POKJA PRAKERIN / INDUSTRI", name: "Imam Fajar Nurzaman, S.Pd." },
      { role: "POKJA UP / TEACHING FACTORY", name: "Indah Pangestuti, S.Pd." },
      { role: "KEPALA BENGKEL / LAB", name: "Heri Kiswanto, S.Pd." },
      { role: "KETUA TUK TK", name: "Mufti Ardia Anggyantoro, S.Pd." },
      {
        role: "GURU PRODUKTIF TK",
        name: "Kris Biyantoro, S.Pd.  ·  Kirmadi, S.Pd.  ·  Endang Setiawan (Toolman)",
      },
    ],
    careerProspects: [
      "Teknisi Instalasi Listrik Gedung & Industri",
      "Panel Maker & Maintenance Motor Listrik",
      "Teknisi Otomasi PLC & Utilitas Pabrik",
      "Wirausaha Layanan Kelistrikan Terstandar",
    ],
    tefaHighlights: [
      "Instalasi & perawatan kelistrikan unit sekolah",
      "Perakitan panel kontrol & trainer listrik",
      "Uji kompetensi TUK ketenagalistrikan",
      "PKL di utilitas pabrik & kontraktor listrik",
    ],
  },
  {
    code: "TM",
    index: "04",
    name: "Teknik Mesin",
    cluster: "Manufaktur & CNC",
    heroSubheadline: "Manufaktur Komponen Presisi, Mesin CNC & Metrologi.",
    summary:
      "Mengoperasikan mesin bubut, frais, dan pemrograman CNC untuk komponen presisi logam.",
    facilities: "Bengkel Manufaktur & CNC",
    industryPartner: "Industri Manufaktur Logam & Pemesinan Presisi",
    learningModel: "Bengkel Bubut/Frais, Pemrograman CNC, TeFa & PKL",
    labTitle: "Bengkel Pemesinan CNC & Laboratorium Metrologi",
    labSubtitle: "Sarana mesin bubut, frais, gerinda, CNC Milling/Turning, dan kalibrasi ukur.",
    labImage: "/images/news-lks.jpg",
    curriculumFocus:
      "Lulusan TM dilatih menghasilkan komponen logam presisi melalui mesin konvensional, pemrograman CAD/CAM, CNC, dan metrologi.",
    curriculumNote:
      "Didukung bengkel manufaktur berstandar industri serta pembinaan rutin Lomba Kompetensi Siswa (LKS) tingkat nasional.",
    competencies: [
      "Pemesinan bubut, frais, dan gerinda presisi logam",
      "Pemrograman serta pengoperasian CNC Milling & Turning",
      "Pengukuran dimensi komponen dan metrologi industri",
    ],
    curriculumModules: [
      {
        num: "01",
        title: "Gambar Manufaktur CAD 2D/3D & Toleransi Geometri",
        description:
          "Membaca gambar kerja teknik mesin, suaian, toleransi ukuran, dan pemodelan CAM komponen.",
      },
      {
        num: "02",
        title: "Pemesinan Konvensional (Bubut, Frais & Gerinda)",
        description:
          "Pembuatan poros bertingkat, ulir, roda gigi, serta penghalusan permukaan presisi tinggi.",
      },
      {
        num: "03",
        title: "Pemrograman & Eksekusi Mesin CNC",
        description:
          "Penyusunan G-code/M-code CNC Turning dan CNC Milling 3-axis untuk produksi komponen massal.",
      },
      {
        num: "04",
        title: "Metrologi Industri & Pengendalian Mutu",
        description:
          "Inspeksi dimensi menggunakan mikrometer, bore gauge, dial indicator, dan projector.",
      },
    ],
    roster: [
      { role: "KETUA PROGRAM KEAHLIAN", name: "Abdul Rokhim, S.Pd.", featured: true },
      { role: "SEKRETARIS JURUSAN", name: "Bagus Wahyu Saputro, S.Pd." },
      { role: "POKJA PRAKERIN / INDUSTRI", name: "Muhammad Musta'in, S.Pd." },
      { role: "POKJA UP / TEACHING FACTORY", name: "Rizal Raditiya, S.Pd." },
      { role: "KEPALA BENGKEL / LAB", name: "Sidik Lestiono, S.Pd." },
      { role: "KETUA TUK TM", name: "Abdul Nasir, S.Pd." },
      {
        role: "GURU PRODUKTIF TM",
        name: "Agus Supriyanto, S.Pd.  ·  Eka Setyawati, S.Pd.  ·  Amir Rosidin, S.Pd.",
      },
    ],
    careerProspects: [
      "CNC Programmer & Machine Operator",
      "Machinist Bubut, Frais & Mould Maker",
      "Quality Control & Inspector Metrologi",
      "Teknisi Produksi Manufaktur Logam",
    ],
    tefaHighlights: [
      "Produksi suku cadang logam Teaching Factory",
      "Pembinaan delegasi LKS Nasional Metrology",
      "Uji kompetensi TUK pemesinan presisi",
      "PKL industri komponen otomotif & mesin",
    ],
  },
  {
    code: "TPFL",
    index: "05",
    name: "Teknik Pengelasan dan Fabrikasi Logam",
    cluster: "Fabrikasi & Metalurgi",
    heroSubheadline: "Pengelasan Terstandar & Fabrikasi Konstruksi Baja.",
    summary:
      "Fabrikasi struktur baja serta pengelasan SMAW, MIG, dan TIG di Teaching Factory sekolah.",
    facilities: "Teaching Factory T.Las & Komatsu",
    industryPartner: "PT Komatsu Indonesia & Industri Fabrikasi Berat",
    learningModel: "Teaching Factory Pengelasan, Kelas Industri, TUK & PKL",
    labTitle: "Bengkel Pengelasan & Teaching Factory TPFL",
    labSubtitle: "Praktikum pengelasan posisi 1G–6G (SMAW, GMAW, GTAW) dan fabrikasi struktur.",
    labImage: "/images/news-kampus.jpg",
    curriculumFocus:
      "Lulusan TPFL dipersiapkan menguasai proses pengelasan logam busur manual dan gas pelindung serta perakitan struktur fabrikasi baja.",
    curriculumNote:
      "Mengintegrasikan kurikulum keselamatan K3 pengelasan, inspeksi mutu sambungan, dan sinkronisasi mitra alat berat.",
    competencies: [
      "Teknik pengelasan SMAW, GMAW/MIG, dan GTAW/TIG",
      "Fabrikasi konstruksi baja dan pembacaan gambar kerja",
      "Pengujian mutu serta standar K3 bengkel pengelasan",
    ],
    curriculumModules: [
      {
        num: "01",
        title: "Shielded Metal Arc Welding (SMAW)",
        description:
          "Pengelasan pelat dan pipa posisi mendatar, tegak, hingga atas kepala sesuai WPS.",
      },
      {
        num: "02",
        title: "Gas Metal & Tungsten Arc Welding (GMAW/GTAW)",
        description:
          "Teknik pengelasan MIG/MAG dan TIG presisi untuk baja karbon serta baja tahan karat.",
      },
      {
        num: "03",
        title: "Fabrikasi Struktur Logam & Thermal Cutting",
        description:
          "Pemotongan pelat oxy-acetylene/plasma, bending, dan perakitan rangka konstruksi baja.",
      },
      {
        num: "04",
        title: "Inspeksi Sambungan Las & Prosedur K3",
        description:
          "Pemeriksaan cacat las visual (welding gauge), pengendalian distorsi, serta alat pelindung K3.",
      },
    ],
    roster: [
      { role: "KETUA PROGRAM KEAHLIAN", name: "A. Solakhudin, S.Pd.", featured: true },
      { role: "SEKRETARIS JURUSAN", name: "Andreas Widya Kurniawan, S.Pd." },
      { role: "POKJA PRAKERIN / INDUSTRI", name: "Indra Priyanto, S.Pd." },
      { role: "POKJA UP / TEACHING FACTORY", name: "Dra. Ade Suryani K." },
      { role: "KEPALA BENGKEL / LAB", name: "Eka Setyawati, S.Pd.T." },
      { role: "KETUA TUK TPFL", name: "Ashabul Ikhrom Sahdan, ST." },
      {
        role: "GURU PRODUKTIF TPFL",
        name: "Tedi Andriyanto, S.T.  ·  Ahmad Fatullah, S.Pd.  ·  Mabruri (Toolman)",
      },
    ],
    careerProspects: [
      "Certified Welder (SMAW / GMAW / GTAW)",
      "Fitter & Fabricator Konstruksi Baja",
      "Welding Quality Control Inspector",
      "Teknisi Produksi Industri Alat Berat",
    ],
    tefaHighlights: [
      "Produksi konstruksi & komponen logam TeFa",
      "Penyelarasan kurikulum dengan PT Komatsu",
      "Uji kompetensi pengelasan di TUK sekolah",
      "Penempatan PKL galangan & fabrikasi berat",
    ],
  },
  {
    code: "TO",
    index: "06",
    name: "Teknik Otomotif",
    cluster: "Kendaraan Ringan & Alat Berat",
    heroSubheadline: "Teknologi Kendaraan Ringan & Kelas Industri Alat Berat.",
    summary:
      "Diagnostik injeksi EFI, kelistrikan bodi, sasis, serta perawatan berkala mobil dan alat berat.",
    facilities: "Bengkel Otomotif & Mitsubishi",
    industryPartner: "Mitsubishi Motors, United Tractors, Honda & GMM",
    learningModel: "Bengkel TKR & TAB, Kelas Industri Mitra & PKL",
    labTitle: "Bengkel Teknik Kendaraan Ringan & Alat Berat",
    labSubtitle: "Praktik engine scan EFI, chasis, serta kelas industri Mitsubishi dan UT.",
    labImage: "/images/news-bakti.jpg",
    curriculumFocus:
      "Lulusan TO menguasai perawatan berkala, diagnostik mesin elektronik, sistem pemindah tenaga, serta pengenalan teknik alat berat.",
    curriculumNote:
      "Didukung kelas industri resmi bersama Mitsubishi, United Tractors (UT), GMM School, dan program magang Honda.",
    competencies: [
      "Diagnostik sistem engine manajemen dan injeksi EFI",
      "Perbaikan kelistrikan bodi, sasis, dan pemindah tenaga",
      "Pemeliharaan berkala kendaraan ringan dan alat berat",
    ],
    curriculumModules: [
      {
        num: "01",
        title: "Engine Manajemen & Diagnostik Injeksi EFI",
        description:
          "Overhaul mesin bensin/diesel, kalibrasi katup, serta pembacaan kode kerusakan scanner OBD-II.",
      },
      {
        num: "02",
        title: "Sistem Sasis, Rem ABS & Pemindah Tenaga",
        description:
          "Pemeliharaan transmisi manual/otomatis, kopling, diferensial, suspensi, dan spooring.",
      },
      {
        num: "03",
        title: "Kelistrikan Otomotif, AC & Bodi Kendaraan",
        description:
          "Sistem starter, pengisian alternator, lampu bodi, serta perawatan pendingin kabin mobil.",
      },
      {
        num: "04",
        title: "Kelas Industri Otomotif & Alat Berat",
        description:
          "Modul penyelarasan standar servis resmi bengkel ATPM Mitsubishi, Honda, dan UT.",
      },
    ],
    roster: [
      { role: "KETUA PROGRAM KEAHLIAN", name: "Rifqi Triawan, S.Pd.", featured: true },
      { role: "SEKRETARIS / KETUA TUK", name: "Faizal Fatkhurohman, S.Pd." },
      { role: "POKJA PRAKERIN", name: "Afik Fitrianto, S.Pd." },
      { role: "POKJA UP / TEACHING FACTORY", name: "Muhamad Mubasir, S.Pd." },
      { role: "KEPALA BENGKEL TKR & TAB", name: "Miftah Darojat, S.Pd.T  ·  Ahmad Bakhtiar Rifqi, S.Pd." },
      {
        role: "KOORD. KELAS INDUSTRI",
        name: "Verawati Sanjoyo, S.Pd. (UT)  ·  Imam Muzakki, S.Pd. (GMM)  ·  Fakhrurroji, S.Pd. (Mitsubishi)",
      },
      {
        role: "GURU PRODUKTIF & ADMIN TUK",
        name: "Yuliyanto, S.Pd. (Honda)  ·  Didit Muji Raharjo, S.Pd.  ·  Muktarom, S.Pd.",
      },
    ],
    careerProspects: [
      "Teknisi Bengkel Resmi Otomotif (ATPM)",
      "Mekanik Alat Berat & Hidrolik Industri",
      "Service Advisor & Engine Diagnostics",
      "Wirausaha Layanan Perawatan Kendaraan",
    ],
    tefaHighlights: [
      "Unit layanan servis berkala Teaching Factory",
      "Kelas industri Mitsubishi, UT, Honda & GMM",
      "Uji kompetensi TUK kejuruan otomotif",
      "Penempatan PKL jaringan bengkel resmi",
    ],
  },
  {
    code: "TJKT",
    index: "07",
    name: "Teknik Jaringan Komputer dan Telekomunikasi",
    cluster: "Jaringan & Cloud Linux",
    heroSubheadline: "Rekayasa Jaringan, Server Linux & Fiber Optik Terstandar Industri.",
    summary:
      "Membangun router jaringan, administrasi server Linux, hingga instalasi fiber optik gedung.",
    facilities: "Red Hat & Fiber Optic Lab",
    industryPartner: "Red Hat Academy & Mitra Infrastruktur DUDI",
    learningModel: "Praktik Bengkel, Teaching Factory, TUK & PKL Industri",
    labTitle: "Laboratorium TJKT & Ruang Server Praktik",
    labSubtitle: "Pembinaan langsung oleh instruktur kejuruan & pengelola Tempat Uji Kompetensi (TUK).",
    labImage: "/images/news-workshop.jpg",
    curriculumFocus:
      "Lulusan TJKT dipersiapkan untuk merancang, mengonfigurasi, dan memelihara infrastruktur jaringan & server modern.",
    curriculumNote:
      "Pembelajaran memadukan teori kejuruan, praktik intensif bengkel, uji kompetensi TUK, serta Praktik Kerja Lapangan (PKL) mitra DUDI.",
    competencies: [
      "Konfigurasi routing, switching, dan keamanan jaringan",
      "Administrasi sistem server Linux & cloud (Red Hat)",
      "Instalasi dan terminasi jaringan kabel fiber optik",
    ],
    curriculumModules: [
      {
        num: "01",
        title: "Perancangan & Konfigurasi Jaringan (LAN / WAN)",
        description:
          "Routing, switching, VLAN, manajemen bandwidth, dan jaringan nirkabel kampus/korporasi.",
      },
      {
        num: "02",
        title: "Administrasi Sistem Server Linux (Red Hat Academy)",
        description:
          "Pengelolaan layanan DNS, web server, virtualisasi, dan otomasi sistem operasi Linux.",
      },
      {
        num: "03",
        title: "Instalasi & Terminasi Transmisi Fiber Optik",
        description:
          "Penyambungan kabel serat optik (fusion splicing), pengujian redaman OPM/OTDR, dan FTTH.",
      },
      {
        num: "04",
        title: "Keamanan Jaringan & Monitoring Infrastruktur",
        description:
          "Konfigurasi firewall, VPN, pengamanan perimeter, serta troubleshooting perangkat jaringan.",
      },
    ],
    roster: [
      { role: "KETUA PROGRAM KEAHLIAN", name: "Euis Murniasih, S.Kom.", featured: true },
      { role: "SEKRETARIS JURUSAN", name: "Mohammad Rahmad Rifa'i, S.Pd." },
      { role: "POKJA PRAKERIN / INDUSTRI", name: "Abdul Ghofur, S.ST." },
      { role: "POKJA UP / TEACHING FACTORY", name: "Saroji, S.Pd." },
      { role: "KEPALA BENGKEL / LAB", name: "Taufiqur Rohman, S.Kom., M.Kom." },
      {
        role: "PENGELOLA TUK TJKT",
        name: "Edy Purnomo, S.Kom.  ·  Adiningtyas Yuli Purwanto, S.Kom.",
      },
      {
        role: "GURU PRODUKTIF TJKT",
        name: "Gandi, S.Kom.  ·  Muh. Nana Aviciena, S.Pd.",
      },
    ],
    careerProspects: [
      "Network & System Administrator",
      "Linux Server Support (Red Hat)",
      "Teknisi Jaringan Fiber Optik",
      "IT Infrastructure & Cloud Engineer",
    ],
    tefaHighlights: [
      "Instalasi Jaringan Komputer Instansi",
      "Perawatan Perangkat & Server Sekolah",
      "Uji Kompetensi TUK Terakreditasi",
      "Penempatan PKL Mitra Telekomunikasi",
    ],
  },
];
