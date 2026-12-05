# Implementation Checklist — Website Yayasan Semesta Inovasi

> Kerjakan secara berurutan per fase. Wajib jalankan `npm run build` sebelum menandai setiap fase sebagai selesai.

## Fase 1: Pembersihan Repositori & Inisialisasi Proyek Statis
- [ ] Inisialisasi proyek Next.js (App Router, TypeScript, Tailwind CSS, folder `src/`) di root `semestainovasi/`.
- [ ] Konfigurasi `next.config.ts` dengan `output: 'export'` dan `images: { unoptimized: true }`.
- [ ] Instal `lucide-react`, `framer-motion`, dan inisialisasi `shadcn/ui` beserta komponen dasar (`button`, `card`, `badge`, `dialog`, `tabs`, `separator`, `sheet`).
- [ ] Terapkan palet warna (Deep Teal `#0F766E` & latar terang bersih) serta font `Plus Jakarta Sans` + `Inter` di `src/app/globals.css` dan `src/app/layout.tsx` sesuai `docs/design.md`.
- [ ] Verifikasi `npm run build` berjalan sukses tanpa error.

## Fase 2: Lapisan Data Statis & Komponen Layout Global
- [ ] Buat `src/types/index.ts` berisi seluruh interface TypeScript sesuai `docs/architecture.md`.
- [ ] Buat seluruh file data statis di `src/data/` (`foundation.ts`, `stats.ts`, `programs.ts`, `team.ts`, `news.ts`, `partners.ts`) yang diisi lengkap dari `docs/content.md`.
- [ ] Bangun `src/components/layout/Navbar.tsx` (sticky header responsif dengan menu mobile `Sheet` dan tombol CTA `Kolaborasi`).
- [ ] Bangun `src/components/layout/Footer.tsx` dan `src/components/layout/PageHeader.tsx`.
- [ ] Pasang `Navbar` dan `Footer` pada `src/app/layout.tsx` serta buat halaman `src/app/not-found.tsx`.
- [ ] Verifikasi `npm run build` berjalan sukses tanpa error.

## Fase 3: Implementasi Halaman Beranda (`/`) dengan Referensi 21st.dev
- [ ] Buat `src/components/sections/HeroSection.tsx` (split hero modern dengan badge lembaga, misi utama, dual CTA, dan kartu visual dampak).
- [ ] Buat `src/components/sections/ImpactStats.tsx` (4 kolom angka dampak dengan animasi counter `framer-motion`).
- [ ] Buat `src/components/sections/FeaturedPrograms.tsx` (menampilkan 3 program unggulan dari `programs.ts`).
- [ ] Buat `src/components/sections/PartnersSection.tsx` dan `src/components/sections/CtaBanner.tsx`.
- [ ] Rakit seluruh bagian tersebut ke dalam `src/app/page.tsx`.
- [ ] Verifikasi `npm run build` berjalan sukses tanpa error.

## Fase 4: Implementasi Halaman Internal (`/tentang-kami`, `/program`, `/berita`, `/kontak`)
- [ ] Implementasi halaman `/tentang-kami` (`src/app/tentang-kami/page.tsx`): Sejarah, Visi-Misi, 4 Nilai Utama, Struktur Pengurus per divisi, dan Kartu Legalitas Yayasan.
- [ ] Implementasi halaman `/program` (`src/app/program/page.tsx`): Filter kategori client-side dan dialog/modal rincian setiap program.
- [ ] Implementasi halaman `/berita` (`src/app/berita/page.tsx`) dengan filter kategori serta halaman detail dinamis statis `/berita/[slug]` (`src/app/berita/[slug]/page.tsx`) menggunakan `generateStaticParams()`.
- [ ] Implementasi halaman `/kontak` (`src/app/kontak/page.tsx`): 3 jalur keterlibatan (Kemitraan, Relawan, Donasi dengan fitur *copy-to-clipboard* nomor rekening), info sekretariat, tombol WhatsApp/Email langsung, dan peta lokasi.
- [ ] Verifikasi `npm run build` berjalan sukses menghasilkan seluruh halaman statis di folder `out/`.

## Fase 5: Audit Kualitas, SEO Metadata, & Finalisasi
- [ ] Tambahkan `metadata` (title, description, OpenGraph) yang unik pada setiap halaman di `src/app/`.
- [ ] Periksa konsistensi kontras warna, fokus keyboard, atribut `aria-label`, serta responsivitas layar mobile (`375px`), tablet (`768px`), dan desktop (`1280px+`).
- [ ] Perbarui `README.md` jika ada instruksi tambahan dan jalankan pemeriksaan akhir `npm run build` hingga bebas dari peringatan maupun error.