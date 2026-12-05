import type { FoundationInfo } from "@/types";

export const foundationInfo: FoundationInfo = {
  name: "Yayasan Semesta Inovasi",
  shortName: "Semesta Inovasi",
  tagline: "Merajut Kolaborasi, Menghadirkan Inovasi Sosial Berkelanjutan",
  heroDescription:
    "Yayasan Semesta Inovasi adalah lembaga nirlaba independen yang berfokus pada perluasan akses pendidikan berkualitas, pemberdayaan ekonomi masyarakat akar rumput, serta pengembangan riset terapan berbasis teknologi tepat guna di Indonesia.",
  foundedYear: 2021,
  history:
    "Berawal dari gerakan kolaborasi lintas akademisi, praktisi teknologi, dan pegiat sosial pada tahun 2021, Yayasan Semesta Inovasi lahir untuk menjembatani kesenjangan akses literasi digital dan kapasitas kewirausahaan masyarakat di daerah. Kami percaya bahwa perubahan sosial yang berkelanjutan hanya dapat terwujud ketika inovasi teknologi dan riset dipadukan dengan partisipasi aktif komunitas lokal.",
  vision:
    "Menjadi lembaga katalisator inovasi sosial terdepan yang mewujudkan masyarakat Indonesia yang berdaya, adaptif, dan berkeadilan melalui pendidikan serta pemanfaatan ilmu pengetahuan.",
  missions: [
    "Memperluas akses pendidikan non-formal, literasi digital, dan peningkatan kapasitas pemuda di wilayah tertinggal dan berkembang.",
    "Mendampingi pelaku UMKM dan kelompok tani/nelayan melalui program pemberdayaan ekonomi berbasis teknologi tepat guna.",
    "Mendorong ekosistem riset terapan dan kolaborasi multipihak antara perguruan tinggi, komunitas, pemerintah, dan sektor swasta.",
    "Menjalankan tata kelola yayasan yang transparan, akuntabel, dan berorientasi pada dampak sosial jangka panjang.",
  ],
  values: [
    {
      id: "integritas",
      title: "Integritas & Transparansi",
      description:
        "Menjunjung tinggi akuntabilitas publik dalam setiap pengelolaan amanah dan pelaporan program.",
      icon: "shield",
    },
    {
      id: "kolaborasi",
      title: "Kolaborasi Inklusif",
      description:
        "Membuka ruang kerja sama setara lintas disiplin ilmu, institusi, dan lapisan masyarakat.",
      icon: "users",
    },
    {
      id: "inovasi",
      title: "Inovasi Berbasis Kebutuhan",
      description:
        "Menghadirkan solusi kreatif yang relevan dengan konteks nyata masyarakat lapangan.",
      icon: "lightbulb",
    },
    {
      id: "keberlanjutan",
      title: "Keberlanjutan Dampak",
      description:
        "Merancang program yang mendorong kemandirian komunitas setelah masa pendampingan berakhir.",
      icon: "sprout",
    },
  ],
  legality: {
    legalName: "Yayasan Semesta Inovasi",
    deedNumber:
      "Nomor 14 Tanggal 18 Agustus 2021, Notaris Dr. Hendra Wijaya, S.H., M.Kn.",
    ministryApproval:
      "Keputusan Menteri Hukum dan HAM RI Nomor AHU-0019482.AH.01.04.Tahun 2021",
    npwp: "43.819.204.7-301.000",
    status: "Lembaga Nirlaba Independen (Terdaftar Resmi)",
  },
  contact: {
    address:
      "Jl. Demang Lebar Daun No. 48, Kel. Lorok Pakjo, Kec. Ilir Barat I, Kota Palembang, Sumatera Selatan 30137",
    city: "Palembang",
    timeZone: "Asia/Jakarta",
    operationalHours: "Senin – Jumat, Pukul 08.30 – 16.30 WIB",
    email: "sekretariat@semestainovasi.or.id",
    partnershipEmail: "kemitraan@semestainovasi.or.id",
    whatsappDisplay: "+62 812-7890-4521",
    whatsappUrl: "https://wa.me/6281278904521",
    volunteerFormUrl: "https://forms.gle/relawan-semestainovasi",
  },
  socialLinks: [
    {
      platform: "Instagram",
      handle: "@semestainovasi.id",
      url: "https://instagram.com/semestainovasi.id",
    },
    {
      platform: "LinkedIn",
      handle: "Yayasan Semesta Inovasi",
      url: "https://www.linkedin.com",
    },
    {
      platform: "YouTube",
      handle: "Semesta Inovasi TV",
      url: "https://www.youtube.com",
    },
  ],
  bankAccounts: [
    {
      id: "bsi",
      bank: "Bank Syariah Indonesia (BSI)",
      accountNumber: "7194820194",
      accountHolder: "Yayasan Semesta Inovasi",
    },
    {
      id: "mandiri",
      bank: "Bank Mandiri",
      accountNumber: "1130018492017",
      accountHolder: "Yayasan Semesta Inovasi",
    },
  ],
  navLinks: [
    { label: "Beranda", href: "/" },
    { label: "Tentang Kami", href: "/tentang-kami" },
    { label: "Program", href: "/program" },
    { label: "Berita", href: "/berita" },
    { label: "Kontak", href: "/kontak" },
  ],
};
