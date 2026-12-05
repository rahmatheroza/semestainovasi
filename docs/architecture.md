# System Architecture — Website Statis Yayasan Semesta Inovasi

## 1. Prinsip Arsitektur
- **Static-First Architecture:** Aplikasi dikonfigurasi menggunakan `output: 'export'` pada Next.js App Router sehingga seluruh halaman dikompilasi menjadi berkas HTML, CSS, dan JS statis di dalam direktori `out/`.
- **Data-Driven UI:** Konten teks dan daftar entitas dipisahkan sepenuhnya dari komponen tampilan. Komponen UI hanya menerima data bertipe ketat (*strict TypeScript interfaces*) dari folder `src/data/`.
- **Zero Backend Dependency:** Tidak ada panggilan `fetch` ke API eksternal saat runtime maupun ketergantungan pada database.

## 2. Struktur Direktori Proyek

```text
semestainovasi/
├── AGENTS.md
├── README.md
├── next.config.ts
├── package.json
├── tsconfig.json
├── template-ref/
│   └── overstory-studio-landing/  # Referensi sumber template (README, overstory-studio-landing.tsx, demo.tsx, demo-autumn.tsx)
├── docs/
│   ├── prd.md
│   ├── architecture.md
│   ├── design.md
│   ├── content.md
│   └── tasks.md
├── public/
│   └── images/                  # Aset gambar statis lokal / ilustrasi SVG
└── src/
    ├── app/
    │   ├── layout.tsx           # Root layout (Font, Metadata, Navbar/Footer global halaman internal)
    │   ├── globals.css          # Konfigurasi Tailwind CSS & CSS variables tema
    │   ├── page.tsx             # Halaman Beranda (/) menggunakan template OverstoryStudioLanding
    │   ├── not-found.tsx        # Halaman 404 kustom
    │   ├── tentang-kami/
    │   │   └── page.tsx         # Halaman Tentang Kami (/tentang-kami)
    │   ├── program/
    │   │   └── page.tsx         # Halaman Katalog Program (/program)
    │   ├── berita/
    │   │   ├── page.tsx         # Halaman Daftar Berita (/berita)
    │   │   └── [slug]/
    │   │       └── page.tsx     # Halaman Detail Berita Statis (/berita/[slug])
    │   └── kontak/
    │       └── page.tsx         # Halaman Kontak & Keterlibatan (/kontak)
    ├── components/
    │   ├── ui/
    │   │   ├── overstory-studio-landing.tsx  # Komponen utama template dari template-ref/overstory-studio-landing/
    │   │   └── ...                           # Komponen dasar shadcn/ui (Button, Card, Badge, Dialog, Tabs, Separator, Sheet)
    │   ├── layout/              # Navbar.tsx, Footer.tsx, PageHeader.tsx
    │   └── sections/            # Wrapper beranda (pemeta data ke OverstoryStudioLanding) & section halaman internal berbasis GSAP
    ├── data/
    │   ├── foundation.ts        # Identitas yayasan, visi-misi, nilai, legalitas, kontak, rekening
    │   ├── stats.ts             # Data angka dampak (Impact Stats)
    │   ├── programs.ts          # Data lengkap program kerja lintas bidang
    │   ├── team.ts              # Data Dewan Pembina, Pengurus Harian, & Dewan Pengawas
    │   ├── news.ts              # Data artikel berita & cerita dampak lengkap dengan konten
    │   └── partners.ts          # Data daftar mitra & kolaborator
    ├── lib/
    │   └── utils.ts             # Utilitas className (cn) dari shadcn/ui
    └── types/
        └── index.ts             # Definisi interface TypeScript untuk seluruh entitas data

## 3. Skema Tipe Data (src/types/index.ts)

export type ProgramCategory =
  | "Pendidikan & Literasi"
  | "Pemberdayaan Masyarakat"
  | "Riset & Inovasi Sosial";

export interface ProgramItem {
  id: string;
  slug: string;
  title: string;
  category: ProgramCategory;
  status: "Sedang Berjalan" | "Selesai";
  summary: string;
  objectives: string[];
  targetBeneficiaries: string;
  location: string;
  period: string;
  impactMetric: string;
  featured: boolean;
}

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  division: "Dewan Pembina" | "Pengurus Harian" | "Dewan Pengawas";
  expertise: string;
}

export interface NewsArticle {
  slug: string;
  title: string;
  category: "Berita Kegiatan" | "Cerita Dampak" | "Publikasi";
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  content: string[];
}

export interface ImpactStat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  description: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  sector: string;
}

## 4. Strategi Routing Statis Dinamis

Pada rute src/app/berita/[slug]/page.tsx, fungsi generateStaticParams() wajib diekspor untuk memetakan seluruh slug dari src/data/news.ts saat proses next build:

export function generateStaticParams() {
  return newsArticles.map((article) => ({
    slug: article.slug,
  }));
}

## 5. Arsitektur Integrasi Template `overstory-studio-landing` & `gsap`

1. **Lokasi Sumber & Penempatan Komponen:**
   - Sumber referensi: `template-ref/overstory-studio-landing/components/overstory-studio-landing/` (`README.md`, `overstory-studio-landing.tsx`, `demo.tsx`, `demo-autumn.tsx`).
   - Penempatan komponen aktif: `src/components/ui/overstory-studio-landing.tsx`, diimpor melalui alias `@/components/ui/overstory-studio-landing` sebagaimana disyaratkan pada `README.md` template.
2. **Dependensi Animasi Utama (`gsap`):**
   - Komponen `src/components/ui/overstory-studio-landing.tsx` menggunakan `gsap` dan `gsap/ScrollTrigger` (`gsap.registerPlugin(ScrollTrigger)` di sisi klien) serta direktif `"use client"`.
   - Tidak menggunakan `framer-motion`; seluruh animasi *scroll-scrubbed*, *WordMorph*, counter angka, *horizontal work track*, pertumbuhan SVG `GrowingTree`, dan *reduced-motion* (`gsap.matchMedia()`) ditangani oleh GSAP + CSS scoped `.ovs-*`.
3. **Kontrak Data & Mode Statis:**
   - Halaman `/` (`src/app/page.tsx`) memetakan data statis dari `src/data/` (`foundation.ts`, `stats.ts`, `programs.ts`, `partners.ts`, `news.ts`) ke props `OverstoryStudioLandingProps` (`brand`, `links`, `status`, `hero`, `logos`, `manifesto`, `stats`, `services`, `work`, `process`, `quotes`, `pricing`, `faq`, `cta`, `footer`, `email`, `season`, `photo`, `seed`, `theme`, `themeToggle`, `onBook`, `onSubscribe`).
   - Karena `overstory-studio-landing.tsx` memiliki `<header className="ovs-nav">` dan `<footer className="ovs-foot">` bawaan, tata letak global (`Navbar.tsx` / `Footer.tsx`) dikoordinasikan agar tidak tampil ganda di halaman `/` (misalnya dirender melalui wrapper layout khusus rute internal atau penyesuaian prop `links`/`footer`).
   - Untuk menjaga kepatuhan 100% Static Export:
     - `photo` menggunakan data URI AVIF bawaan template (`OVS_PHOTO`), foto statis lokal di `public/images/`, atau `photo={null}` untuk memakai *generated canvas canopy* tanpa permintaan jaringan eksternal.
     - `onBook` mengarahkan ke rute `/kontak`, `mailto:`, atau `#contact` statis.
     - `onSubscribe` dilarang memanggil `fetch("/api/...")`; gunakan tautan/aksi klien statis atau sembunyikan bila tidak relevan.