# Implementation Checklist — Website Yayasan Semesta Inovasi

> Kerjakan secara berurutan per fase. Wajib jalankan `npm run build` sebelum menandai setiap fase sebagai selesai.

## Fase 1: Pembersihan Repositori & Inisialisasi Proyek Statis
- [x] Inisialisasi proyek Next.js (App Router, TypeScript, Tailwind CSS, folder `src/`) di root `semestainovasi/`.
- [x] Konfigurasi `next.config.ts` dengan `output: 'export'` dan `images: { unoptimized: true }`.
- [x] Instal `lucide-react`, `gsap`, dan inisialisasi `shadcn/ui` beserta komponen dasar (`button`, `card`, `badge`, `dialog`, `tabs`, `separator`, `sheet`).
- [x] Tempatkan komponen template dari `template-ref/overstory-studio-landing/components/overstory-studio-landing/overstory-studio-landing.tsx` ke `src/components/ui/overstory-studio-landing.tsx` (merujuk pada `README.md`, `demo.tsx`, dan `demo-autumn.tsx` di `template-ref/overstory-studio-landing/`), pastikan direktif `"use client"` dan import `gsap` + `gsap/ScrollTrigger` siap dikompilasi.
- [x] Terapkan palet warna (Deep Teal `#0F766E` & latar terang bersih) serta font `Plus Jakarta Sans` + `Inter` di `src/app/globals.css` dan `src/app/layout.tsx` sesuai `docs/design.md`.
- [x] Verifikasi `npm run build` berjalan sukses tanpa error.

## Fase 2: Lapisan Data Statis & Komponen Layout Global
- [x] Buat `src/types/index.ts` berisi seluruh interface TypeScript sesuai `docs/architecture.md`.
- [x] Buat seluruh file data statis di `src/data/` (`foundation.ts`, `stats.ts`, `programs.ts`, `team.ts`, `news.ts`, `partners.ts`) yang diisi lengkap dari `docs/content.md`.
- [x] Bangun `src/components/layout/Navbar.tsx` (sticky header responsif dengan menu mobile `Sheet` dan tombol CTA `Kolaborasi`) untuk rute internal (`/tentang-kami`, `/program`, `/berita`, `/kontak`).
- [x] Bangun `src/components/layout/Footer.tsx` dan `src/components/layout/PageHeader.tsx`.
- [x] Koordinasikan pemasangan `Navbar` dan `Footer` agar tampil konsisten pada rute internal (tanpa duplikasi header/footer dengan `OverstoryStudioLanding` di `/`) serta buat halaman `src/app/not-found.tsx`.
- [x] Verifikasi `npm run build` berjalan sukses tanpa error.

## Fase 3: Implementasi Halaman Beranda (`/`) Berbasis Template `overstory-studio-landing` & `gsap`
- [x] Buat komponen/wrapper beranda (mis. `src/components/sections/HomeLanding.tsx`) yang mengimpor `@/components/ui/overstory-studio-landing` dan memetakan konten resmi Bahasa Indonesia dari `src/data/` (`foundation.ts`, `stats.ts`, `programs.ts`, `partners.ts`, `news.ts`) ke props `OverstoryStudioLandingProps`.
- [x] Selaraskan visual & token warna `src/components/ui/overstory-studio-landing.tsx` (`.ovs-root` / `--ovs-*`, `season`, `seed`, `theme`) dengan identitas Deep Teal Yayasan Semesta Inovasi sesuai `docs/design.md`, tanpa menimpa variabel di `src/app/globals.css`.
- [x] Pastikan seluruh bagian storyboard beranda berjalan dengan `gsap` + `ScrollTrigger`: Hero (`Canopy`/`PhotoCanopy`, `WordMorph`, logo mitra), Manifesto & 4-kolom Impact Stats counter (`gsap`), Pilar Program (`services`), Track Horizontal Program Unggulan (`work`), Tahapan Dampak (`GrowingTree` pada `process`), Kutipan Cerita Dampak (`quotes`), FAQ + salin email, serta Finale CTA (`onBook` & `onSubscribe` patuh mode statis tanpa `/api/*`).
- [x] Rakit halaman beranda ke dalam `src/app/page.tsx` dan pastikan tautan navigasi (`Beranda`, `Tentang Kami`, `Program`, `Berita`, `Kontak`) terhubung ke rute Next.js maupun section internal yang tepat.
- [x] Verifikasi `npm run build` berjalan sukses tanpa error.

## Fase 4: Implementasi Halaman Internal (`/tentang-kami`, `/program`, `/berita`, `/kontak`)
- [x] Implementasi halaman `/tentang-kami` (`src/app/tentang-kami/page.tsx`): Sejarah, Visi-Misi, 4 Nilai Utama, Struktur Pengurus per divisi, dan Kartu Legalitas Yayasan dengan animasi masuk ringan berbasis `gsap`.
- [x] Implementasi halaman `/program` (`src/app/program/page.tsx`): Filter kategori client-side dan dialog/modal rincian setiap program.
- [x] Implementasi halaman `/berita` (`src/app/berita/page.tsx`) dengan filter kategori serta halaman detail dinamis statis `/berita/[slug]` (`src/app/berita/[slug]/page.tsx`) menggunakan `generateStaticParams()`.
- [x] Implementasi halaman `/kontak` (`src/app/kontak/page.tsx`): 3 jalur keterlibatan (Kemitraan, Relawan, Donasi dengan fitur *copy-to-clipboard* nomor rekening), info sekretariat, tombol WhatsApp/Email langsung, dan peta lokasi.
- [x] Verifikasi `npm run build` berjalan sukses menghasilkan seluruh halaman statis di folder `out/`.

## Fase 5: Audit Kualitas, SEO Metadata, & Finalisasi
- [ ] Tambahkan `metadata` (title, description, OpenGraph) yang unik pada setiap halaman di `src/app/`.
- [ ] Periksa konsistensi kontras warna, fokus keyboard, atribut `aria-label`, dukungan `prefers-reduced-motion` (`data-still` pada `overstory-studio-landing`), serta responsivitas layar mobile (`375px`), tablet (`768px`), dan desktop (`1280px+`).
- [ ] Perbarui `README.md` jika ada instruksi tambahan dan jalankan pemeriksaan akhir `npm run build` hingga bebas dari peringatan maupun error.