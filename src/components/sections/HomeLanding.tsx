"use client";

import { useRouter } from "next/navigation";

import OverstoryStudioLanding, {
  type OvsCase,
  type OvsCaseMockData,
  type OvsLogo,
  type OvsMark,
  type OvsMock,
  type OvsQuote,
  type OvsService,
  type OvsStep,
} from "@/components/ui/overstory-studio-landing";
import { foundationInfo } from "@/data/foundation";
import { newsArticles } from "@/data/news";
import { partners } from "@/data/partners";
import { programs } from "@/data/programs";
import { impactStats } from "@/data/stats";
import { boardMembers } from "@/data/team";

const PARTNER_MARKS: OvsMark[] = [
  "scribe",
  "leaf",
  "knot",
  "venn",
  "watch",
  "slash",
];

const FEATURED_MOCK_CONFIG: Record<
  string,
  {
    mark: OvsMark;
    mock: OvsMock;
    metric: string;
    metricLabel: string;
    tint: [string, string];
    mockData: OvsCaseMockData;
  }
> = {
  "akademi-literasi-digital-pelajar": {
    mark: "scribe",
    mock: "doc",
    metric: "91%",
    metricLabel: "tingkat kelulusan proyek akhir siswa di 42 sekolah mitra",
    tint: ["#ccfbf1", "#14b8a6"],
    mockData: {
      domain: "aldp.semestainovasi.or.id",
      subtitle: "Modul Pelajar SMP/SMA · 180 Guru Pendamping",
      headline: "Literasi Digital, Keamanan Siber & Etika AI",
      tags: ["42 Sekolah Mitra", "3.200 Siswa"],
    },
  },
  "akselerasi-umkm-pangan-lokal": {
    mark: "knot",
    mock: "dashboard",
    metric: "+38%",
    metricLabel: "rata-rata kenaikan pendapatan 450 UMKM binaan",
    tint: ["#fef3c7", "#f59e0b"],
    mockData: {
      domain: "umkm.semestainovasi.or.id",
      kpis: [
        ["UMKM Binaan", "450"],
        ["Izin P-IRT", "312"],
        ["Omzet", "+38%"],
      ],
    },
  },
  "laboratorium-inovasi-desa-pertanian-cerdas": {
    mark: "leaf",
    mock: "chat",
    metric: "32%",
    metricLabel: "efisiensi penggunaan air irigasi pada 6 demplot tani",
    tint: ["#d1fae5", "#0f766e"],
    mockData: {
      domain: "labdesa.semestainovasi.or.id",
      messages: [
        "Sensor kelembapan tanah Zona A: 64%. Irigasi hemat air dijadwalkan otomatis.",
        "Laporan kelompok tani Muara Enim: konsumsi air turun 32% musim ini.",
        "Dokumentasi teknis mikrokontroler dipublikasikan terbuka untuk komunitas.",
      ],
    },
  },
};

export function HomeLanding() {
  const router = useRouter();

  const mappedLogos: OvsLogo[] = partners.map((partner, index) => ({
    name: partner.name,
    mark: PARTNER_MARKS[index % PARTNER_MARKS.length],
    type: index % 3 === 1 ? "serif" : "sans",
  }));

  const mappedStats = impactStats.map((stat) => ({
    value: stat.value,
    suffix: stat.suffix,
    label: `${stat.label} — ${stat.description}`,
  }));

  const serviceItems: OvsService[] = [
    {
      title: "Pendidikan & Literasi",
      art: "brand",
      time: "42 Sekolah · 5 Pojok Baca",
      text: "Memperluas akses pendidikan non-formal, literasi digital pelajar, keamanan siber remaja, dan pemanfaatan AI secara etis bersama guru pendamping.",
      tags: [
        "Literasi Digital",
        "Keamanan Siber",
        "Etika AI",
        "Pojok Baca Pesisir",
      ],
    },
    {
      title: "Pemberdayaan Masyarakat",
      art: "product",
      time: "660+ Pelaku Usaha & Pengrajin",
      text: "Pendampingan intensif pelaku UMKM pangan lokal dan koperasi digital pengrajin perempuan agar berdaya saing di pasar regional.",
      tags: [
        "Standardisasi P-IRT",
        "Desain Kemasan",
        "Katalog Digital",
        "Koperasi Wastra",
      ],
    },
    {
      title: "Riset & Inovasi Sosial",
      art: "code",
      time: "18 Tim Peneliti · 6 Demplot",
      text: "Pengembangan teknologi tepat guna berbiaya rendah seperti sensor kelembapan tanah pertanian dan riset ketahanan iklim perkotaan.",
      tags: [
        "Pertanian Cerdas",
        "Sensor IoT Hemat",
        "Ketahanan Iklim",
        "Naskah Kebijakan",
      ],
    },
    {
      title: "Tata Kelola & Kemitraan",
      art: "system",
      time: `Berdiri ${foundationInfo.foundedYear} · Resmi Kemenkumham`,
      text: "Menjalankan tata kelola yayasan yang transparan dan akuntabel serta membuka ruang kolaborasi CSR, perguruan tinggi, dan relawan.",
      tags: [
        "84% Penyaluran Program",
        "Program CSR",
        "Riset Perguruan Tinggi",
        "Relawan Lapangan",
      ],
    },
  ];

  const featuredCases: OvsCase[] = programs
    .filter((program) => program.featured)
    .map((program) => {
      const cfg = FEATURED_MOCK_CONFIG[program.slug];
      return {
        client: program.title,
        mark: cfg?.mark || "leaf",
        kind: program.category,
        title: program.summary,
        metric: cfg?.metric || "100%",
        metricLabel: cfg?.metricLabel || program.impactMetric,
        year: program.period,
        mock: cfg?.mock || "dashboard",
        mockData: cfg?.mockData,
        tint: cfg?.tint || ["#ccfbf1", "#0f766e"],
        href: "/program",
      };
    });

  const processSteps: OvsStep[] = [
    {
      name: "Akar",
      when: "Tahap 01",
      title: "Pemetaan Kebutuhan",
      text: "Riset partisipatif bersama sekolah, kelompok tani, dan pelaku UMKM untuk merumuskan intervensi yang kontekstual di daerah.",
    },
    {
      name: "Tunas",
      when: "Tahap 02",
      title: "Desain & Kurikulum",
      text: "Penyusunan modul literasi digital, prototipe teknologi tepat guna, serta lokakarya fasilitator dan guru pendamping.",
    },
    {
      name: "Cabang",
      when: "Tahap 03",
      title: "Pendampingan Lapangan",
      text: "Implementasi program lintas kabupaten/kota bersama relawan mahasiswa, akademisi perguruan tinggi, dan mitra institusi.",
    },
    {
      name: "Kanopi",
      when: "Tahap 04",
      title: "Kemandirian Dampak",
      text: "Serah terima pengelolaan mandiri kepada komunitas lokal disertai publikasi capaian dan laporan amanah secara terbuka.",
    },
  ];

  const chairMember = boardMembers.find(
    (member) => member.role === "Ketua Yayasan"
  );
  const impactArticle = newsArticles.find(
    (article) => article.slug === "kisah-ibu-suryani-umkm-olahan-ikan-patin"
  );
  const iotArticle = newsArticles.find(
    (article) =>
      article.slug === "kolaborasi-iot-pertanian-hortikultura-muara-enim"
  );

  const quotes: OvsQuote[] = [
    {
      quote:
        impactArticle?.excerpt ||
        "Pendampingan kemasan dan pencatatan keuangan membantu kelompok usaha perempuan di Ogan Ilir meningkatkan kapasitas produksi hingga dua kali lipat.",
      name: "Ibu Suryani",
      role: "Penggerak UMKM Olahan Patin, Kec. Indralaya",
      mark: "knot",
    },
    {
      quote:
        iotArticle?.excerpt ||
        "Integrasi sensor kelembapan tanah sederhana mampu menghemat penggunaan air irigasi hingga 32 persen selama satu musim tanam cabai.",
      name: "Kelompok Tani Muda",
      role: "Mitra Laboratorium Inovasi Desa, Muara Enim",
      mark: "leaf",
    },
    {
      quote:
        "Keberhasilan transformasi pendidikan di daerah sangat bergantung pada kesiapan guru sebagai fasilitator utama agar modul dapat terus direplikasi mandiri oleh sekolah.",
      name: chairMember?.name || "Rizky Pratama Putra, S.Kom., M.M.",
      role: `${chairMember?.role || "Ketua Yayasan"} ${foundationInfo.name}`,
      mark: "scribe",
    },
  ];

  const faqItems = [
    {
      q: "Bagaimana cara menjalin kemitraan program atau CSR institusi?",
      a: `Institusi perusahaan, perguruan tinggi, maupun lembaga filantropi dapat mengirimkan surat ketertarikan atau proposal kolaborasi ke ${foundationInfo.contact.partnershipEmail} atau menghubungi narahubung resmi melalui halaman Kontak.`,
    },
    {
      q: "Bagaimana legalitas dan akuntabilitas Yayasan Semesta Inovasi?",
      a: `Yayasan Semesta Inovasi terdaftar resmi berdasarkan Akta Pendirian ${foundationInfo.legality.deedNumber}, ${foundationInfo.legality.ministryApproval}, serta NPWP ${foundationInfo.legality.npwp}.`,
    },
    {
      q: "Bagaimana cara bergabung menjadi relawan program lapangan?",
      a: "Mahasiswa, akademisi, dan praktisi yang berminat mendampingi kegiatan literasi maupun pemberdayaan dapat mendaftar langsung melalui tautan formulir relawan pada halaman Kontak.",
    },
    {
      q: "Ke mana dukungan donasi program disalurkan?",
      a: "Seluruh dukungan donasi disalurkan melalui rekening resmi atas nama Yayasan Semesta Inovasi (BSI dan Bank Mandiri) dengan 84% dana kelolaan dialokasikan langsung untuk kegiatan pendampingan lapangan.",
    },
  ];

  const chairpersonInitials = boardMembers
    .filter((m) => m.division === "Pengurus Harian")
    .slice(0, 3)
    .map((m) =>
      m.name
        .split(" ")
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
    ) as [string, string, string];

  return (
    <OverstoryStudioLanding
      brand={foundationInfo.name}
      wordmark="SEMESTA INOVASI"
      links={foundationInfo.navLinks}
      navCta={{ label: "Kolaborasi", href: "/kontak" }}
      status={`${foundationInfo.legality.status} · Berdiri ${foundationInfo.foundedYear}`}
      season="teal"
      seed={7}
      photo={null}
      theme="auto"
      themeToggle={true}
      email={foundationInfo.contact.email}
      hero={{
        lead: "Merajut Kolaborasi untuk",
        words: ["Pendidikan", "Literasi", "UMKM", "Inovasi"],
        tail: "Berkelanjutan.",
        subtitle: foundationInfo.heroDescription,
        primaryCta: { label: "Jelajahi Program", href: "/program" },
        secondaryCta: { label: "Tentang Yayasan", href: "/tentang-kami" },
        trusted: "Dipercaya mitra perguruan tinggi, komunitas, dan institusi",
        cue: "Gulir untuk menelusuri dampak",
        above: "Di atas kanopi dampak",
      }}
      logos={mappedLogos}
      manifesto={{
        kicker: "Profil Kelembagaan",
        text: `${foundationInfo.name} menjembatani [team] akses literasi digital, pemberdayaan ekonomi UMKM, [chart] serta riset teknologi tepat guna [leaf] bersama komunitas lokal Indonesia.`,
      }}
      teamInitials={chairpersonInitials}
      stats={mappedStats}
      services={{
        kicker: "Pilar Program",
        title: "Tiga bidang inovasi sosial dan tata kelola yang berkelanjutan.",
        text: "Setiap program dirancang bersama pendidik, pelaku usaha mikro, peneliti muda, dan masyarakat akar rumput agar berdampak jangka panjang.",
        items: serviceItems,
      }}
      work={{
        kicker: "Program Unggulan",
        title: "Inisiatif prioritas yang sedang bertumbuh di lapangan.",
        items: featuredCases,
        next: "Lihat seluruh program lintas bidang kami",
        nextCta: { label: "Lihat Semua Program", href: "/program" },
      }}
      process={{
        kicker: "Metodologi Dampak",
        title: "Dari pemetaan kebutuhan hingga kemandirian komunitas.",
        steps: processSteps,
      }}
      quotes={quotes}
      quotesTitle="Sorotan Cerita Dampak"
      quotesSectionLabel="Sorotan Cerita Dampak"
      quoteControlsLabels={{
        prev: "Cerita sebelumnya",
        next: "Cerita berikutnya",
        item: "Cerita dampak",
      }}
      pricing={null}
      faq={{
        kicker: "Pertanyaan Umum",
        title: "Informasi kemitraan, relawan, dan akuntabilitas.",
        text: `Ingin berdiskusi seputar program CSR, riset terapan, atau dokumentasi legalitas? Hubungi sekretariat resmi kami di ${foundationInfo.contact.operationalHours}.`,
        items: faqItems,
      }}
      cta={{
        title: "Mari merajut kolaborasi untuk dampak sosial berkelanjutan.",
        text: "Terbuka untuk kemitraan CSR institusi, kolaborasi riset perguruan tinggi, partisipasi relawan, dan dukungan program.",
        button: "Mulai Kolaborasi",
        buttonHref: "/kontak",
      }}
      footer={{
        hideNewsletter: true,
        summaryTitle: foundationInfo.tagline,
        summaryText: `${foundationInfo.contact.address} (${foundationInfo.contact.operationalHours})`,
        summaryCta: { label: "Hubungi & Kolaborasi", href: "/kontak" },
        columns: [
          {
            title: "Navigasi",
            links: foundationInfo.navLinks,
          },
          {
            title: "Bidang Program",
            links: [
              { label: "Pendidikan & Literasi", href: "/program" },
              { label: "Pemberdayaan Masyarakat", href: "/program" },
              { label: "Riset & Inovasi Sosial", href: "/program" },
              { label: "Berita & Publikasi", href: "/berita" },
            ],
          },
          {
            title: "Kanal Resmi",
            links: [
              ...foundationInfo.socialLinks.map((social) => ({
                label: social.platform,
                href: social.url,
              })),
              {
                label: "WhatsApp Admin",
                href: foundationInfo.contact.whatsappUrl,
              },
            ],
          },
        ],
        city: `Kota ${foundationInfo.contact.city}`,
        timeZone: foundationInfo.contact.timeZone,
        note: foundationInfo.legality.status,
        copyright: `© ${new Date().getFullYear()} ${foundationInfo.name}. Seluruh hak cipta dilindungi.`,
        backToTop: "Kembali ke atas",
      }}
      copyLabels={{
        copied: "Tersalin!",
        copiedFull: "Email tersalin ke papan klip",
      }}
      labels={{
        skip: "Lewati ke konten utama",
        navAria: "Navigasi Utama",
        menuAria: "Menu Navigasi",
        themeDay: "Ubah ke mode terang",
        themeDusk: "Ubah ke mode senja",
      }}
      onBook={() => router.push("/kontak")}
    />
  );
}
