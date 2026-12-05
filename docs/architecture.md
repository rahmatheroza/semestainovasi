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
    │   ├── layout.tsx           # Root layout (Font, Metadata, Navbar, Footer)
    │   ├── globals.css          # Konfigurasi Tailwind CSS & CSS variables tema
    │   ├── page.tsx             # Halaman Beranda (/)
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
    │   ├── ui/                  # Komponen dasar shadcn/ui (Button, Card, Badge, Dialog, Tabs)
    │   ├── layout/              # Navbar.tsx, Footer.tsx, PageHeader.tsx
    │   └── sections/            # Komponen UI adaptasi 21st.dev (Hero, Stats, ProgramGrid, dll.)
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