# Portal Resmi SMK Negeri 1 Adiwerna (`smk-profile-stmadb`)

Portal web profil resmi **SMK Negeri 1 Adiwerna** (*ASEAN Eco School · Kab. Tegal*), dibangun dengan **Next.js 16 (App Router + Static Export)**, **Tailwind CSS 4**, **GSAP + ScrollTrigger**, **Lenis Smooth Scroll**, dan runtime **Bun**.

**Live Production:** [https://smk.lilbach.web.id/](https://smk.lilbach.web.id/)

---

## Fitur & Peta Halaman (`7` Rute Utama)

| Rute | Halaman | Fitur Utama |
| :--- | :--- | :--- |
| `/` | **Beranda** | Hero parallax, ASEAN Eco School chrome, bento stats (`173` pendidik, `313` mitra industri), 7 jurusan ledger, showcase Bidang ADB + dual marquee logo mitra transparan, kolase berita, dan `#kontak` dengan embed Google Maps + form sekretariat |
| `/profil/` | **Profil Sekolah** | Tentang kami, identitas sekolah (`NPSN 20325261`, `PO BOX 24`), visi & 6 misi, sambutan Kepala Sekolah, struktur organisasi, 4 penghargaan, direktori guru/staff, pemutar audio *Mars SMK Nasional*, & video *Profil Sekolah Sehat* |
| `/program-keahlian/` | **Program Keahlian** | Switcher interaktif 7 kompetensi (`DPIB`, `TE`, `TK`, `TM`, `TPFL`, `TO`, `TJKT`), kurikulum `01–04`, roster pengelola/guru produktif, dan Teaching Factory |
| `/bidang-adb/` | **Bidang ADB** | Anchor rail 4 bidang layanan + akses Portal eRapor (`eraport.smkn1adw.sch.id`), Kalender Pendidikan, ketentuan seragam & tata tertib `5R`, kemitraan `313` DUDI (`10+` Kelas Industri, `7 Unit` TeFa), dan matriks fasilitas kampus `5 Ha` |
| `/ekstrakurikuler/` | **Ekstrakurikuler** | Hero filter 5 klaster unit, sorotan OSIS & PMR, direktori 7 unit ekstrakurikuler aktif, dan daftar prestasi unggulan |
| `/bkk/` | **BKK & Tracer Study** | Kartu Solar `BMW`, alur penempatan 4 langkah, ledger rekrutmen DUDI (`humascall@gmail.com`), pilar *Bekerja · Melanjutkan · Wirausaha*, dan form modal interaktif *Tracer Study Alumni* |
| `/berita/` | **Portal Berita** | Filter kategori, live search, penghitung & peringkat *Most Viewed*, serta tampilan baca artikel penuh (`?artikel=SLUG`) |

---

## Sistem Desain (`Option B · Solar Orange + Soft Sky Blue`)

| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| **Solar Orange (Primary CTA)** | `#FF5A1F` / `#E84A0C` | CTA pill (`Kontak Kami`), active state pill & tab filter, tombol aksi utama |
| **Sky Accent (Interactive)** | `#0369A1` / `#0284C7` / `#38BDF8` | Breadcrumb, heading highlight, link sekunder, dan badge terang di surface gelap |
| **Blueprint Ice (Surface)** | `#F0F7FE` | Canvas utama subhalaman dengan hairline grid `#C5DFF5` / `#D0E4F5` |
| **Midnight Navy (Obsidian Surface)** | `#091322` / `#0F1D32` / `#132642` | Hero banner, showcase Bidang ADB, pre-footer CTA, dan footer |

---

## Arsitektur Folder (Atomic + Feature-Modular)

Struktur kode memisahkan primitif UI (*atoms*), tata letak global (*layout*), modul fitur per domain (*features*), serta repositori data terketik (*data*) agar siap dimigrasikan ke backend **Rust CMS**:

```text
src/
├── app/                          # Next.js 16 App Router (routes, metadata, manifest, robots)
│   ├── page.tsx                  # /
│   ├── profil/page.tsx           # /profil/
│   ├── program-keahlian/page.tsx # /program-keahlian/
│   ├── bidang-adb/page.tsx       # /bidang-adb/
│   ├── ekstrakurikuler/page.tsx  # /ekstrakurikuler/
│   ├── bkk/page.tsx              # /bkk/
│   └── berita/page.tsx           # /berita/
├── components/
│   ├── ui/                       # Atomic primitives & shared UI molecules
│   │   ├── MagneticButton.tsx
│   │   ├── SubpageHero.tsx
│   │   ├── PreFooterCta.tsx
│   │   ├── PartnerMarquee.tsx
│   │   └── ContactModal.tsx
│   └── layout/                   # Global shell, navigation, smooth scroll & SEO
│       ├── LiquidGlassNav.tsx
│       ├── QuietFooter.tsx
│       ├── SmoothScrollProvider.tsx
│       └── JsonLd.tsx
├── features/                     # Domain-colocated feature views (organisms)
│   ├── home/                     # HomeClient + LandingKontakSection
│   ├── profil/                   # ProfilClient
│   ├── program-keahlian/         # ProgramKeahlianClient
│   ├── bidang-adb/               # BidangAdbClient
│   ├── ekstrakurikuler/          # EkstrakurikulerClient
│   ├── bkk/                      # BkkClient
│   └── berita/                   # BeritaClient
├── data/                         # CMS-ready typed domain repositories (Rust serde mirror)
│   ├── types.ts                  # Kontrak interface & DTO seluruh entitas sekolah
│   ├── profile.ts                # Identitas, statistik, pimpinan, staff, media, kontak
│   ├── majors.ts                 # 7 Program Keahlian + kurikulum + roster
│   ├── bidang-adb.ts             # Bidang ADB, 313 DUDI, Kalender Pendidikan, Sarpras
│   ├── kesiswaan-bkk.ts          # Ekstrakurikuler, BKK & Tracer Study BMW
│   ├── news.ts                   # Arsip berita sekolah
│   ├── school.ts                 # Barrel re-export (@/data/school)
│   └── school.test.ts            # Unit test integritas data, aset disk & state reducer
├── hooks/                        # Custom React & GSAP hooks
│   ├── useSubpageMotion.ts       # Shared GSAP Hero Parallax + ScrollTrigger reveal
│   ├── useHomeMotion.ts
│   ├── useHomeUI.ts
│   ├── useLiquidPill.ts
│   ├── useMobileDrawer.ts
│   └── useScrollSpy.ts
└── lib/
    └── seo.ts                    # Metadata builder & JSON-LD EducationalOrganization
```

---

## Menjalankan Proyek Secara Lokal

> **Prasyarat:** Gunakan **`bun`** sebagai package manager dan runtime (`>= 1.3`).

```bash
# 1. Install dependencies
bun install

# 2. Jalankan development server (Turbopack)
bun run dev
```

Buka [http://localhost:3000](http://localhost:3000).

---

## Pengujian, Linting & Static Build

```bash
# Unit test integritas domain & aset publik (168 assertions)
bun test

# Type-checking TypeScript
bunx tsc --noEmit

# Linting ESLint
bun run lint

# Build static export ke folder ./out
bun run build
```

---

## Deployment

Proyek dikonfigurasi dengan `output: "export"` dan `trailingSlash: true` ([`next.config.ts`](./next.config.ts)), menghasilkan berkas statis siap saji di `out/` yang dijalankan di belakang `nginx:alpine` + Caddy HTTPS:

```bash
bun run build && rsync -avz --delete out/ lilbach:/srv/apps/smk-profile-stmadb/dist/
```

---

## Roadmap Fase 2 — Full CMS dengan Rust

Seluruh kontrak tipe data di [`src/data/types.ts`](./src/data/types.ts) telah dipisahkan dari data statis agar siap dihubungkan dengan backend **Full CMS berbasis Rust** (Axum / SQLx / PostgreSQL + object storage S3/MinIO) untuk pengelolaan dinamis:
- Manajemen **Berita & Views Counter** secara real-time
- Pengelolaan **Roster Guru, Program Keahlian & Mitra DUDI (`313+`)**
- Pengumpulan & ekspor data formulir **BKK & Tracer Study Alumni (BMW)** serta **Sekretariat Kontak**
- Sinkronisasi jadwal **Kalender Pendidikan**, prestasi siswa, dan unit **Ekstrakurikuler**

---

## Lisensi

Source code proyek ini dilisensikan di bawah **[MIT License](./LICENSE)** (`© 2026 SALUTIONS · Akhmad Zaqi Riyadi & SMK Negeri 1 Adiwerna`).  
Seluruh logo resmi sekolah, identitas institusi, dokumentasi foto/video, serta merek dagang mitra DUDI yang ada di direktori `public/` merupakan hak cipta milik masing-masing pemilik resmi dan digunakan khusus untuk portal informasi SMK Negeri 1 Adiwerna.

