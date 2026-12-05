# Design System & Pemetaan Komponen 21st.dev

## 1. Arah Visual & Karakter Desain
- **Karakter:** Modern, bersih, humanis, transparan, dan terpercaya sebagai institusi nirlaba.
- **Pendekatan Layout:** Banyak ruang putih (*generous whitespace*), kartu dengan batas halus (`border-border`), sudut membulat konsisten (`rounded-xl` / `rounded-2xl`), serta hierarki tipografi yang tegas.
- **Mode Warna:** Fokus pada **Light Mode** yang terang dan mudah dibaca oleh seluruh kalangan usia.

## 2. Sistem Warna (`src/app/globals.css`)
Seluruh komponen wajib menggunakan token semantik `shadcn/ui` berikut:

| Token Semantik | Nilai Hex Referensi | Peran Visual |
| :--- | :--- | :--- |
| `--background` | `#FFFFFF` | Latar belakang utama halaman |
| `--foreground` | `#0F172A` | Warna teks judul dan isi utama (kontras tinggi) |
| `--card` | `#FFFFFF` | Latar belakang kartu program, pengurus, dan berita |
| `--muted` | `#F1F5F9` | Latar belakang bagian selang-seling (*alternating section*) |
| `--muted-foreground` | `#475569` | Teks deskripsi sekunder, tanggal, dan subjudul |
| `--primary` | `#0F766E` *(Deep Teal / Emerald)* | Warna identitas utama yayasan, tombol aksi primer, dan sorotan ikon |
| `--primary-foreground` | `#FFFFFF` | Teks di atas tombol `bg-primary` |
| `--secondary` | `#CCFBF1` *(Soft Teal Tint)* | Latar belakang badge kategori dan aksen lembut |
| `--secondary-foreground` | `#115E59` | Teks di atas elemen `bg-secondary` |
| `--accent` | `#F59E0B` *(Warm Amber)* | Aksen pendukung terbatas untuk penanda status/sorotan khusus |
| `--border` | `#E2E8F0` | Garis pemisah antarbagian dan garis tepi kartu |

## 3. Tipografi
- **Heading Font (`--font-heading`):** `Plus Jakarta Sans` (Bobot: `600`, `700`, `800`) — memberikan kesan modern, ramah, dan institusional.
- **Body Font (`--font-sans`):** `Inter` (Bobot: `400`, `500`, `600`) — menjaga keterbacaan optimal pada paragraf panjang dan tabel legalitas.

## 4. Pemetaan Section ke Referensi Komponen 21st.dev

| Bagian / Halaman | Referensi Gaya Komponen di 21st.dev | Sumber Data (`src/data/`) | Catatan Adaptasi |
| :--- | :--- | :--- | :--- |
| **Navbar** (`layout/Navbar.tsx`) | *Sticky Glassmorphic Header + Mobile Sheet Menu* | `foundation.ts` | Gunakan `bg-background/80 backdrop-blur-md border-b border-border` |
| **Hero Beranda** (`sections/HeroSection.tsx`) | *Split Hero with Pill Badge, Dual CTA & Visual Frame* | `foundation.ts` | Gunakan ilustrasi SVG/kartu dampak visual bersih tanpa ketergantungan gambar eksternal berat |
| **Angka Dampak** (`sections/ImpactStats.tsx`) | *Minimalist 4-Column Animated Number Counter* | `stats.ts` | Animasi angka berjalan saat masuk layar menggunakan `framer-motion` |
| **Program Unggulan** (`sections/FeaturedPrograms.tsx`) | *Bento Grid / 3-Column Feature Cards with Hover Lift* | `programs.ts` | Filter `featured === true`, gunakan `Badge` untuk kategori |
| **Logo Mitra** (`sections/PartnersMarquee.tsx`) | *Clean Logo Cloud / Subtle Infinite Marquee* | `partners.ts` | Tampilkan kartu logo/tipografi institusi mitra dengan gaya monokrom halus |
| **Visi, Misi & Nilai** (`sections/VisionMission.tsx`) | *Asymmetric Two-Column Statement + 4-Card Value Grid* | `foundation.ts` | Gunakan ikon `lucide-react` di dalam wadah `bg-secondary text-primary` |
| **Struktur Pengurus** (`sections/TeamSection.tsx`) | *Grouped Team Profile Cards with Role Badges* | `team.ts` | Kelompokkan per divisi (`Dewan Pembina`, `Pengurus Harian`, `Dewan Pengawas`) |
| **Legalitas Yayasan** (`sections/LegalityCard.tsx`) | *Structured Key-Value Institutional Trust Card* | `foundation.ts` | Tampilkan nomor Akta, SK Kemenkumham, dan NPWP secara rapi |
| **Katalog Program** (`sections/ProgramCatalog.tsx`) | *Filterable Card Grid + Detail Modal Dialog* | `programs.ts` | Filter kategori berbasis `useState` + `Dialog` rincian program |
| **Keterlibatan & Kontak** (`sections/ContactChannels.tsx`) | *3-Tier Action Cards + Copy-to-Clipboard Account Box* | `foundation.ts` | Tambahkan umpan balik visual *"Tersalin!"* saat nomor rekening/email diklik |