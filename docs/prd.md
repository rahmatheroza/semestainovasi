# Product Requirements Document (PRD) — Website Yayasan Semesta Inovasi

## 1. Latar Belakang & Tujuan Produk
Yayasan Semesta Inovasi membutuhkan platform digital resmi berupa website *company profile* statis yang mampu merepresentasikan kredibilitas kelembagaan, transparansi pengelolaan, serta rekam jejak program sosial secara terstruktur.

**Tujuan Utama:**
1. Memperkenalkan profil, visi-misi, legalitas, dan susunan pengurus yayasan secara terbuka kepada publik.
2. Mendokumentasikan program kerja dan cerita dampak lapangan secara rapi dan mudah ditelusuri.
3. Menyediakan jalur komunikasi dan kolaborasi yang praktis bagi calon mitra, donor, akademisi, dan relawan tanpa memerlukan infrastruktur backend yang kompleks.

## 2. Target Pengguna
- **Mitra Institusi & Donor:** Perusahaan (CSR), perguruan tinggi, dan lembaga filantropi yang meninjau legalitas serta portofolio program yayasan sebelum menjalin kemitraan.
- **Relawan & Mahasiswa:** Individu yang ingin mengetahui kegiatan lapangan dan mendaftar sebagai relawan program.
- **Masyarakat Umum & Penerima Manfaat:** Publik yang mencari informasi layanan, beasiswa/pelatihan, maupun berita kegiatan yayasan.

## 3. Ruang Lingkup Sistem (Scope)
- **In-Scope:** 5 rute halaman utama + 1 rute detail artikel statis, navigasi responsif (desktop & mobile), filter kategori client-side pada halaman Program dan Berita, serta fitur salin kontak/rekening (*copy-to-clipboard*).
- **Out-of-Scope:** Sistem login/admin panel, database, payment gateway otomatis, dan formulir penyimpanan data ke server.

## 4. Spesifikasi Halaman & Fitur

### 4.1. Komponen Global (Muncul di Semua Halaman)
- **Navbar Sticky:** Logo & nama Yayasan Semesta Inovasi, menu navigasi (`Beranda`, `Tentang Kami`, `Program`, `Berita`, `Kontak`), tombol CTA utama (`Kolaborasi`), serta drawer/menu hamburger untuk tampilan mobile.
- **Footer:** Deskripsi singkat yayasan, tautan cepat halaman, ringkasan alamat sekretariat, email resmi, tautan media sosial, dan hak cipta.

### 4.2. Halaman Beranda (`/`)
1. **Hero Section:** Badge identitas lembaga, headline misi utama yang kuat, subheadline deskriptif, tombol CTA primer (`Jelajahi Program`) dan sekunder (`Tentang Yayasan`), serta visual ilustrasi/foto kegiatan lapangan.
2. **Impact Stats (Angka Dampak):** Menampilkan 4 indikator capaian utama (Total Penerima Manfaat, Program Terlaksana, Wilayah Jangkauan, Mitra Kolaborator) dengan animasi penghitung angka saat masuk viewport.
3. **Highlight Program Unggulan:** Menampilkan 3 program prioritas dari masing-masing bidang beserta kategori, lokasi, dan tautan ke halaman detail program.
4. **Sorotan Cerita Dampak:** Kutipan testimoni atau ringkasan dampak nyata dari penerima manfaat/mitra.
5. **Logo Mitra & Kolaborator:** Deretan logo/nama institusi mitra (perguruan tinggi, komunitas, mitra CSR).
6. **Banner Ajakan Kolaborasi:** Bagian penutup sebelum footer yang mengarahkan pengunjung ke halaman `/kontak`.

### 4.3. Halaman Tentang Kami (`/tentang-kami`)
1. **Header Halaman & Sejarah Singkat:** Narasi latar belakang berdirinya Yayasan Semesta Inovasi dan fokus permasalahan sosial yang ditangani.
2. **Visi, Misi, & Nilai Utama:** Kartu visi yayasan, daftar poin misi strategis, serta 4 pilar nilai organisasi (Integritas, Kolaborasi, Keberlanjutan, Inklusivitas).
3. **Struktur Kepengurusan:** Daftar pengurus yang dikelompokkan berdasarkan organ yayasan (**Dewan Pembina**, **Pengurus Harian**, dan **Dewan Pengawas**) lengkap dengan nama, jabatan, dan fokus keahlian.
4. **Legalitas & Akuntabilitas:** Informasi resmi mencakup Nomor Akta Pendirian Notaris, Nomor SK Pengesahan Kemenkumham RI, Nomor Pokok Wajib Pajak (NPWP) Yayasan, dan Domisili Hukum.

### 4.4. Halaman Program (`/program`)
1. **Filter Kategori Interaktif:** Tombol tab filter client-side (`Semua Program`, `Pendidikan & Literasi`, `Pemberdayaan Masyarakat`, `Riset & Inovasi Sosial`).
2. **Katalog Kartu Program:** Setiap kartu menampilkan badge kategori, status pelaksanaan (`Sedang Berjalan` atau `Selesai`), judul program, ringkasan tujuan, target penerima manfaat, dan wilayah pelaksanaan.
3. **Dialog/Detail Program:** Pengunjung dapat membuka rincian indikator capaian dan periode pelaksanaan program melalui modal/drawer detail tanpa berpindah ke server eksternal.

### 4.5. Halaman Berita & Cerita Dampak (`/berita` dan `/berita/[slug]`)
1. **Daftar Artikel (`/berita`):** Filter kategori (`Semua`, `Berita Kegiatan`, `Cerita Dampak`, `Publikasi`) dan grid kartu artikel yang menampilkan tanggal publikasi, kategori, estimasi waktu baca, judul, dan ringkasan.
2. **Halaman Detail Artikel (`/berita/[slug]`):** Menampilkan konten artikel lengkap, penulis/tim redaksi, tanggal terbit, dan navigasi kembali ke daftar berita. Seluruh slug di-generate secara statis saat build.

### 4.6. Halaman Kontak & Keterlibatan (`/kontak`)
1. **Tiga Jalur Keterlibatan:**
   - *Kemitraan & CSR Institusi* (tautan email proposal & WhatsApp narahubung).
   - *Pendaftaran Relawan* (informasi kriteria relawan & tautan eksternal pendaftaran).
   - *Dukungan Donasi Program* (informasi rekening resmi atas nama yayasan dengan tombol salin nomor rekening).
2. **Informasi Sekretariat & Peta:** Alamat lengkap kantor sekretariat, jam operasional layanan, email resmi, nomor WhatsApp admin, serta sematan peta lokasi.