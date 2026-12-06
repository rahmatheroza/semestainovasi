# Website Company Profile — Yayasan Semesta Inovasi

Website profil resmi **Yayasan Semesta Inovasi**, sebuah lembaga nirlaba yang bergerak di bidang pendidikan dan literasi, pemberdayaan masyarakat, serta riset dan inovasi sosial. Website ini dibangun sebagai aplikasi web statis modern yang ringan, responsif, dan mudah diakses oleh calon mitra, relawan, maupun masyarakat umum.

## Tech Stack

- **Framework:** Next.js (App Router — Static Export)
- **Bahasa:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS & `shadcn/ui`
- **Animasi & Ikon:** GSAP (`ScrollTrigger`) & Lucide React
- **Tipografi:** `Plus Jakarta Sans` & `Inter` (`next/font/google`)

## Struktur Dokumentasi Proyek

Seluruh spesifikasi perencanaan proyek tersimpan di dalam folder `docs/`:

- `AGENTS.md` — Aturan teknis, batasan arsitektur statis, dan standar integrasi komponen UI.
- `docs/prd.md` — Spesifikasi kebutuhan halaman dan elemen fitur website.
- `docs/architecture.md` — Rancangan struktur folder kode, routing statis, dan skema data TypeScript.
- `docs/design.md` — Panduan identitas visual, palet warna, tipografi, dan pemetaan komponen UI.
- `docs/content.md` — Draf konten resmi Yayasan Semesta Inovasi (profil, visi-misi, program, pengurus, berita, dan kontak).
- `docs/tasks.md` — Daftar tahapan pengerjaan dari inisialisasi hingga verifikasi build final.

## Struktur Halaman Utama

1. **Beranda (`/`)** — Landing page interaktif berbasis GSAP & ScrollTrigger berisi ringkasan misi yayasan, statistik capaian dampak, pilar program, program unggulan, tahapan metodologi, cerita dampak, FAQ, dan ajakan kolaborasi.
2. **Tentang Kami (`/tentang-kami`)** — Sejarah pendirian, visi & misi, empat nilai utama, struktur kepengurusan per divisi, serta informasi legalitas resmi yayasan.
3. **Program (`/program`)** — Katalog program kerja lintas bidang dengan filter kategori interaktif dan modal rincian program.
4. **Berita & Cerita Dampak (`/berita` & `/berita/[slug]`)** — Dokumentasi kegiatan terbaru, kisah penerima manfaat, dan publikasi capaian yang di-generate statis melalui `generateStaticParams()`.
5. **Kontak & Kolaborasi (`/kontak`)** — Tiga jalur keterlibatan (Kemitraan & CSR, Pendaftaran Relawan, Dukungan Donasi dengan salin nomor rekening), info sekretariat, dan peta lokasi.

## Sumber Konten Statis

Seluruh data website dikelola secara statis (tanpa backend maupun database) di direktori `src/data/`:

- `foundation.ts`, `stats.ts`, `programs.ts`, `team.ts`, `news.ts`, `partners.ts`.

## Menjalankan Proyek Secara Lokal

1. **Instal seluruh dependensi:**
   ```bash
   npm install
   ```

2. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000` di browser untuk melihat tampilan website.

3. **Pemeriksaan lint dan build statis produksi:**
   ```bash
   npm run lint
   npm run build
   ```
   Hasil build statis (`output: "export"`) akan dihasilkan di folder `out/` dan siap di-deploy ke Vercel atau layanan static hosting lainnya.