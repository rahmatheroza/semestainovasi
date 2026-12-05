<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Project Rules & AI Agent Guidelines — Yayasan Semesta Inovasi

## 1. Identitas & Sifat Proyek
- **Nama Proyek:** Website Company Profile Yayasan Semesta Inovasi
- **Arsitektur Utama:** **100% Website Statis (Static Site Generation / Static Export)** tanpa backend server dan tanpa database.
- **Tujuan:** Menampilkan profil kelembagaan, legalitas, struktur pengurus, katalog program sosial, berita kegiatan, serta kanal informasi kolaborasi/kontak secara profesional, cepat, dan responsif.

## 2. Tech Stack Wajib
- **Framework:** Next.js (App Router) dengan TypeScript (`strict: true`)
- **Styling:** Tailwind CSS + `shadcn/ui`
- **Ikon & Animasi:** `lucide-react` dan `gsap` (GSAP + `ScrollTrigger`, sesuai kebutuhan template `overstory-studio-landing`)
- **Font:** `next/font/google` (`Plus Jakarta Sans` & `Inter`)
- **Template Referensi Utama:** `overstory-studio-landing` (`template-ref/overstory-studio-landing/`), ditempatkan di `src/components/ui/overstory-studio-landing.tsx`
- **Target Build:** Static Export (`output: 'export'` pada `next.config.ts`) untuk deployment ke Vercel atau static hosting.

## 3. Batasan Ketat Mode Statis (Tanpa Database)
1. **DILARANG** menginstal atau mengonfigurasi database, ORM, maupun BaaS apa pun (termasuk Prisma, Drizzle, Supabase, Firebase, MongoDB, PostgreSQL, MySQL, atau SQLite).
2. **DILARANG** membuat API Routes (`src/app/api/*`), Server Actions yang menulis data, maupun sistem autentikasi/login (`NextAuth`, `Clerk`, dll.).
3. Seluruh konten halaman (program, berita, struktur pengurus, mitra, kontak) wajib bersumber dari modul TypeScript statis di dalam direktori `src/data/` yang disalin dari `docs/content.md`.
4. Interaksi pengguna pada halaman Kontak/Keterlibatan hanya menggunakan tautan eksternal langsung (`mailto:`, `https://wa.me/...`, tautan Google Forms), penyematan peta statis, atau fitur client-side seperti *copy-to-clipboard* nomor rekening/email.
5. Konfigurasi `next.config.ts` wajib menyertakan `output: 'export'` dan `images: { unoptimized: true }` agar proses build menghasilkan berkas statis murni tanpa error.

## 4. Aturan Integrasi Template `overstory-studio-landing` & Komponen 21st.dev
1. **Penempatan File Template:** Salin/tempatkan komponen utama dari `template-ref/overstory-studio-landing/components/overstory-studio-landing/overstory-studio-landing.tsx` ke `src/components/ui/overstory-studio-landing.tsx` (sesuai konvensi `@/components/ui/overstory-studio-landing` pada `README.md` template, `demo.tsx`, dan `demo-autumn.tsx`). Jangan mengubah isi referensi di dalam `template-ref/`.
2. **Normalisasi Token Warna & Scoped Styles:** Komponen UI `shadcn/ui` dan adaptasi 21st.dev wajib menggunakan semantic color tokens (`bg-background`, `text-foreground`, `bg-primary`, `text-primary-foreground`, `bg-secondary`, `bg-muted`, `text-muted-foreground`, `border-border`). Untuk `src/components/ui/overstory-studio-landing.tsx`, pertahankan cakupan style `.ovs-*` (`OVS_CSS`) dan selaraskan variabel warna `--ovs-*` (seperti `--ovs-accent`, `--ovs-soft`, `--ovs-paper`, `--ovs-ink`, `--ovs-forest`) dengan identitas Deep Teal yayasan (`#0F766E`) melalui props/adaptasi tanpa merusak struktur animasinya.
3. **Proteksi Tema Global:** Jangan menimpa variabel CSS tema utama di `src/app/globals.css` saat mengintegrasikan `overstory-studio-landing` atau komponen baru dari 21st.dev.
4. **Manajemen Dependensi Animasi (`gsap`):** Sesuai `template-ref/overstory-studio-landing/README.md`, instal `gsap` secara eksplisit melalui `npm install gsap` (untuk `gsap` dan `gsap/ScrollTrigger`), serta primitif `@radix-ui/*` bila diperlukan komponen `shadcn/ui`. Jangan menggunakan `framer-motion` sebagai dependensi animasi utama.
5. **Client Boundary & Mode Statis:** Komponen yang menggunakan hook interaktif (`useState`, `useEffect`, `useLayoutEffect`) atau animasi `gsap` + `ScrollTrigger` (termasuk `src/components/ui/overstory-studio-landing.tsx`) wajib memiliki direktif `"use client"` di baris paling atas serta registrasi plugin `ScrollTrigger` di sisi klien (`typeof window !== "undefined"`). Saat mengonfigurasi prop `onBook` atau `onSubscribe`, tetap patuhi batasan mode statis (tanpa panggilan `fetch("/api/...")`).

## 5. Alur Kerja Agen
1. Sebelum menulis atau mengubah kode, selalu baca `docs/prd.md`, `docs/architecture.md`, `docs/design.md`, `docs/content.md`, `docs/tasks.md`, serta referensi `template-ref/overstory-studio-landing/` bila mengerjakan komponen landing page.
2. Kerjakan maksimal **1 fase** dari `docs/tasks.md` dalam satu sesi pengerjaan.
3. Setelah menyelesaikan setiap fase, jalankan `npm run build` untuk memastikan tidak ada error TypeScript, ESLint, maupun kegagalan static export, lalu centang (`[x]`) tugas yang telah selesai di `docs/tasks.md`.