# Project Rules & AI Agent Guidelines — Yayasan Semesta Inovasi

## 1. Identitas & Sifat Proyek
- **Nama Proyek:** Website Company Profile Yayasan Semesta Inovasi
- **Arsitektur Utama:** **100% Website Statis (Static Site Generation / Static Export)** tanpa backend server dan tanpa database.
- **Tujuan:** Menampilkan profil kelembagaan, legalitas, struktur pengurus, katalog program sosial, berita kegiatan, serta kanal informasi kolaborasi/kontak secara profesional, cepat, dan responsif.

## 2. Tech Stack Wajib
- **Framework:** Next.js (App Router) dengan TypeScript (`strict: true`)
- **Styling:** Tailwind CSS + `shadcn/ui`
- **Ikon & Animasi:** `lucide-react` dan `framer-motion`
- **Font:** `next/font/google` (`Plus Jakarta Sans` & `Inter`)
- **Target Build:** Static Export (`output: 'export'` pada `next.config.ts`) untuk deployment ke Vercel atau static hosting.

## 3. Batasan Ketat Mode Statis (Tanpa Database)
1. **DILARANG** menginstal atau mengonfigurasi database, ORM, maupun BaaS apa pun (termasuk Prisma, Drizzle, Supabase, Firebase, MongoDB, PostgreSQL, MySQL, atau SQLite).
2. **DILARANG** membuat API Routes (`src/app/api/*`), Server Actions yang menulis data, maupun sistem autentikasi/login (`NextAuth`, `Clerk`, dll.).
3. Seluruh konten halaman (program, berita, struktur pengurus, mitra, kontak) wajib bersumber dari modul TypeScript statis di dalam direktori `src/data/` yang disalin dari `docs/content.md`.
4. Interaksi pengguna pada halaman Kontak/Keterlibatan hanya menggunakan tautan eksternal langsung (`mailto:`, `https://wa.me/...`, tautan Google Forms), penyematan peta statis, atau fitur client-side seperti *copy-to-clipboard* nomor rekening/email.
5. Konfigurasi `next.config.ts` wajib menyertakan `output: 'export'` dan `images: { unoptimized: true }` agar proses build menghasilkan berkas statis murni tanpa error.

## 4. Aturan Integrasi Komponen 21st.dev
1. **Normalisasi Token Warna:** Setiap komponen UI yang diadaptasi dari **21st.dev** wajib disesuaikan kelas warnanya agar menggunakan semantic color tokens `shadcn/ui` (`bg-background`, `text-foreground`, `bg-primary`, `text-primary-foreground`, `bg-secondary`, `bg-muted`, `text-muted-foreground`, `border-border`).
2. **Proteksi Tema Global:** Jangan menimpa variabel CSS tema utama di `src/app/globals.css` saat menambahkan komponen baru dari 21st.dev.
3. **Manajemen Dependensi:** Jika komponen 21st.dev membutuhkan paket tambahan (seperti `framer-motion` atau primitif `@radix-ui/*`), instal paket tersebut secara eksplisit melalui `npm install`.
4. **Client Boundary:** Komponen yang menggunakan hook interaktif (`useState`, `useEffect`) atau animasi `framer-motion` wajib diberi direktif `"use client"` di baris paling atas agar tidak memicu error saat proses *static build*.

## 5. Alur Kerja Agen
1. Sebelum menulis atau mengubah kode, selalu baca `docs/prd.md`, `docs/architecture.md`, `docs/design.md`, `docs/content.md`, dan `docs/tasks.md`.
2. Kerjakan maksimal **1 fase** dari `docs/tasks.md` dalam satu sesi pengerjaan.
3. Setelah menyelesaikan setiap fase, jalankan `npm run build` untuk memastikan tidak ada error TypeScript, ESLint, maupun kegagalan static export, lalu centang (`[x]`) tugas yang telah selesai di `docs/tasks.md`.