# Design System & Pemetaan Template `overstory-studio-landing`

## 1. Arah Visual & Karakter Desain
- **Template Referensi Utama:** `overstory-studio-landing` (`template-ref/overstory-studio-landing/`), diinstal ke `src/components/ui/overstory-studio-landing.tsx` sesuai konvensi `README.md` template.
- **Karakter:** Modern, bersih, humanis, transparan, organis/ekologis (metafora kanopi hutan & pertumbuhan bertahap), serta terpercaya sebagai institusi nirlaba.
- **Pendekatan Layout:** Komposisi editorial dengan *generous whitespace*, *sticky scroll-driven stages* berbasis **GSAP + ScrollTrigger**, kartu dengan batas halus (`border-border`), sudut membulat konsisten (`rounded-xl` / `rounded-2xl` / `28px` pada kartu track), serta hierarki tipografi yang tegas.
- **Mode Warna:** Fokus pada **Light Mode** (*daylight*) yang terang dan mudah dibaca oleh seluruh kalangan usia, dengan dukungan opsional mode **Dark/Dusk** (`theme="auto" | "light" | "dark"`) yang disediakan oleh `overstory-studio-landing`.

## 2. Sistem Warna (`src/app/globals.css` & Scoped Token `--ovs-*`)
Seluruh komponen `shadcn/ui` dan halaman internal wajib menggunakan token semantik `shadcn/ui` berikut:

| Token Semantik | Nilai Hex Referensi | Peran Visual |
| :--- | :--- | :--- |
| `--background` | `#FFFFFF` | Latar belakang utama halaman internal |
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

### Penyelarasan Token Scoped `overstory-studio-landing` (`.ovs-root`)
Komponen `src/components/ui/overstory-studio-landing.tsx` membawa blok `<style>{OVS_CSS}</style>` yang terisolasi pada prefix `.ovs-*` agar tidak menimpa `src/app/globals.css`:
- Variabel utama pada `.ovs-root` (`--ovs-ink`, `--ovs-ink2`, `--ovs-paper`, `--ovs-card`, `--ovs-mist`, `--ovs-line`, `--ovs-forest`, `--ovs-accent`, `--ovs-soft`) serta prop `season` (`"summer" | "autumn" | "blossom"`) dan `seed` mengatur nuansa kanopi (foto ter-grade di canvas atau *generated canopy* 4 lapis sebagai *fallback*).
- Untuk menjaga konsistensi merek **Yayasan Semesta Inovasi**, selaraskan aksen dan permukaan `.ovs-root` (atau adaptasi di wrapper/komponen) agar harmonis dengan palet Deep Teal (`#0F766E`), `#0F172A`, dan latar terang bersih tanpa merusak keterbacaan teks di atas kanopi maupun dukungan `prefers-reduced-motion: reduce` (`data-still`).

## 3. Tipografi & Sistem Animasi (`gsap`)
- **Heading Font (`--font-heading`):** `Plus Jakarta Sans` (Bobot: `600`, `700`, `800`) — memberikan kesan modern, ramah, dan institusional.
- **Body Font (`--font-sans`):** `Inter` (Bobot: `400`, `500`, `600`) — menjaga keterbacaan optimal pada paragraf panjang dan tabel legalitas.
- **Display/Morph Accent (`--ovs-serif`):** Pada `overstory-studio-landing.tsx`, kata kunci berganti (`WordMorph`) dan beberapa *kicker* menggunakan *condensed serif stack* bawaan template.
- **Mesin Animasi Utama (`gsap`):** Sesuai `template-ref/overstory-studio-landing/README.md`, seluruh animasi utama (intro *mask reveal*, *WordMorph* 3D flip, *scroll-scrubbed canopy rise*, parallax pointer, *gust on click*, *manifesto word fill*, counter angka, *cursor-following service preview*, *horizontal work track*, SVG *GrowingTree*, kartu miring 3D, *finale clip-path*, dan *footer wordmark rise*) digerakkan oleh **`gsap` dan `gsap/ScrollTrigger`** — menggantikan kebutuhan `framer-motion`.

## 4. Pemetaan Section ke Template `overstory-studio-landing` & Halaman Internal

### 4.1. Halaman Beranda (`/`) — Storyboard `src/components/ui/overstory-studio-landing.tsx`
| Urutan Storyboard Template | Prop / Bagian di `overstory-studio-landing.tsx` | Pemetaan Konten Yayasan (`src/data/`) | Catatan Adaptasi & Animasi (`gsap`) |
| :--- | :--- | :--- | :--- |
| **1. Arrival, Alive & Rise (Hero)** | `status`, `hero` (`lead`, `words`, `tail`, `trusted`, `cue`), `logos`, `photo`, `season`, `seed` | `foundation.ts` & `partners.ts` | Kanopi foto (`PhotoCanopy`) / kanvas prosedural (`Canopy`), `WordMorph` kata kunci misi (mis. `Pendidikan`, `Literasi`, `UMKM`, `Riset`), logo mitra, dan transisi naik menembus awan (`ovs-veil`) via `gsap` + `ScrollTrigger`. |
| **2. Manifesto & Angka Dampak** | `manifesto` (`kicker`, `text` dengan token `[team]`, `[chart]`, `[leaf]`), `stats` (`OvsStat[]`) | `foundation.ts` & `stats.ts` | Pengisian kata demi kata saat scroll (`[data-mw]`) + 4 kolom counter angka dampak (`[data-count]`) yang dianimasikan dengan **`gsap`** + `ScrollTrigger` (menggantikan `framer-motion`). |
| **3. Services / Pilar Program** | `services` (`kicker`, `title`, `text`, `items`: `OvsService[]`) | `programs.ts` / fokus bidang yayasan | Daftar akordeon interaktif dengan garis tergambar via `gsap`, *hover tint*, dan kartu pratinjau ilustrasi (`ServiceArt`) yang mengikuti kursor. |
| **4. Work / Program Unggulan** | `work` (`kicker`, `title`, `items`: `OvsCase[]`, `next`) | `programs.ts` (`featured === true`) | Track horizontal di layar lebar (`>= 820px`) dengan efek *skew* mengikuti kecepatan scroll & *progress meter* via `gsap` + `ScrollTrigger`; menumpuk vertikal di mobile. |
| **5. Process / Tahapan Dampak** | `process` (`kicker`, `title`, `steps`: `OvsStep[]`) | `foundation.ts` / metodologi program | Visual `GrowingTree` 4 tahap (*Seed, Sapling, Branch, Canopy* atau padanan Bahasa Indonesia) yang tumbuh seiring scroll menggunakan `gsap` + `ScrollTrigger`. |
| **6. Quotes / Cerita Dampak** | `quotes` (`OvsQuote[]`) | `news.ts` / testimoni penerima manfaat | Seksi gelap teduh dengan cahaya berbintik (*dappled light*), timer progres otomatis (jeda saat hover/fokus), dan animasi kata naik via `gsap`. |
| **7. Pricing / Skema Kolaborasi** | `pricing` (`OvsPlan[]` atau `null`) | `foundation.ts` (jika diadaptasi ke skema kemitraan/donasi, atau `null` bila tidak relevan) | Gunakan `pricing={null}` jika fokus beranda langsung ke FAQ & CTA, atau sesuaikan untuk jalur Kemitraan/Relawan/Donasi tanpa transaksi pembayaran otomatis. |
| **8. Questions / FAQ & Salin Email** | `faq` (`OvsFaq[]`), `email` | `foundation.ts` | Akordeon FAQ + kartu kontak cepat dengan tombol *copy-to-clipboard* untuk `sekretariat@semestainovasi.or.id`. |
| **9. Finale & Footer** | `cta`, `footer`, `brand`, `onBook`, `onSubscribe` | `foundation.ts` | `onBook` diarahkan ke `/kontak` atau bagian `#contact` statis; `onSubscribe` harus berjalan client-side/tautan eksternal tanpa `/api/*` agar patuh mode statis. |

### 4.2. Halaman Internal & Komponen Pendukung (`shadcn/ui` + `gsap`)
| Bagian / Halaman | Referensi Komponen | Sumber Data (`src/data/`) | Catatan Adaptasi |
| :--- | :--- | :--- | :--- |
| **Navbar Global** (`layout/Navbar.tsx`) | *Sticky Glassmorphic Header + Mobile Sheet Menu* | `foundation.ts` | Dipakai di halaman internal (`/tentang-kami`, `/program`, `/berita`, `/kontak`) dengan `bg-background/80 backdrop-blur-md border-b border-border`; pada `/` dikoordinasikan agar tidak ganda dengan nav bawaan `OverstoryStudioLanding`. |
| **Footer Global** (`layout/Footer.tsx`) | *Institutional Footer* | `foundation.ts` | Alamat sekretariat, tautan cepat rute Next.js, media sosial, dan hak cipta yayasan untuk halaman internal. |
| **Visi, Misi & Nilai** (`sections/VisionMission.tsx`) | *Asymmetric Two-Column Statement + 4-Card Value Grid* | `foundation.ts` | Gunakan ikon `lucide-react` di dalam wadah `bg-secondary text-primary` serta animasi masuk ringan berbasis `gsap`. |
| **Struktur Pengurus** (`sections/TeamSection.tsx`) | *Grouped Team Profile Cards with Role Badges* | `team.ts` | Kelompokkan per divisi (`Dewan Pembina`, `Pengurus Harian`, `Dewan Pengawas`). |
| **Legalitas Yayasan** (`sections/LegalityCard.tsx`) | *Structured Key-Value Institutional Trust Card* | `foundation.ts` | Tampilkan nomor Akta, SK Kemenkumham, dan NPWP secara rapi. |
| **Katalog Program** (`sections/ProgramCatalog.tsx`) | *Filterable Card Grid + Detail Modal Dialog* | `programs.ts` | Filter kategori berbasis `useState` + `Dialog` rincian program. |
| **Keterlibatan & Kontak** (`sections/ContactChannels.tsx`) | *3-Tier Action Cards + Copy-to-Clipboard Account Box* | `foundation.ts` | Tambahkan umpan balik visual *"Tersalin!"* saat nomor rekening/email diklik. |