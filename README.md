# Website Company Profile — Yayasan Semesta Inovasi

Website profil resmi **Yayasan Semesta Inovasi**, sebuah lembaga nirlaba yang bergerak di bidang pendidikan dan literasi, pemberdayaan masyarakat, serta riset dan inovasi sosial. Website ini dibangun sebagai aplikasi web statis modern yang ringan, responsif, dan mudah diakses oleh calon mitra, relawan, maupun masyarakat umum.

## Tech Stack

- **Framework:** Next.js (App Router — Static Export)
- **Bahasa:** TypeScript
- **Styling:** Tailwind CSS & `shadcn/ui`
- **Animasi & Ikon:** Framer Motion & Lucide React

## Struktur Dokumentasi Proyek

Seluruh spesifikasi perencanaan proyek tersimpan di dalam folder `docs/`:

- `AGENTS.md` — Aturan teknis, batasan arsitektur statis, dan standar integrasi komponen UI.
- `docs/prd.md` — Spesifikasi kebutuhan halaman dan elemen fitur website.
- `docs/architecture.md` — Rancangan struktur folder kode, routing statis, dan skema data TypeScript.
- `docs/design.md` — Panduan identitas visual, palet warna, tipografi, dan pemetaan komponen UI dari 21st.dev.
- `docs/content.md` — Draf konten resmi Yayasan Semesta Inovasi (profil, visi-misi, program, pengurus, berita, dan kontak).
- `docs/tasks.md` — Daftar tahapan pengerjaan dari inisialisasi hingga verifikasi build final.

## Struktur Halaman Utama

1. **Beranda (`/`)** — Ringkasan misi yayasan, statistik capaian dampak, program unggulan, dan daftar mitra.
2. **Tentang Kami (`/tentang-kami`)** — Sejarah pendirian, visi & misi, nilai utama, struktur kepengurusan, serta informasi legalitas yayasan.
3. **Program (`/program`)** — Katalog program kerja lintas bidang dengan filter kategori interaktif.
4. **Berita & Cerita Dampak (`/berita`)** — Dokumentasi kegiatan terbaru dan kisah penerima manfaat.
5. **Kontak & Kolaborasi (`/kontak`)** — Informasi kemitraan institusi, pendaftaran relawan, kanal donasi resmi, dan kontak sekretariat.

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

3. **Build versi statis produksi:**
   ```bash
   npm run build
   ```
   Hasil build statis akan dihasilkan di folder `out/` dan siap di-deploy ke Vercel atau layanan static hosting lainnya.