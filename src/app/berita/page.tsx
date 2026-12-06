import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/PageHeader";
import { NewsCatalog } from "@/components/sections/NewsCatalog";
import { foundationInfo } from "@/data/foundation";

export const metadata: Metadata = {
  title: "Berita & Cerita Dampak",
  description:
    "Berita kegiatan lapangan, cerita dampak penerima manfaat UMKM dan kelompok tani, serta publikasi laporan capaian Yayasan Semesta Inovasi.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: foundationInfo.name,
    url: "/berita",
    title: `Berita & Cerita Dampak | ${foundationInfo.name}`,
    description:
      "Dokumentasi kegiatan program, kisah nyata penerima manfaat, dan publikasi keterbukaan amanah Yayasan Semesta Inovasi.",
  },
};

export default function BeritaPage() {
  return (
    <main id="main-content" className="flex-1">
      <PageHeader
        badge="Berita & Cerita Dampak"
        title="Kabar Lapangan & Publikasi"
        description="Dokumentasi kegiatan program, kisah nyata penerima manfaat, serta publikasi laporan capaian Yayasan Semesta Inovasi."
        breadcrumbs={[{ label: "Berita" }]}
      />
      <NewsCatalog />
    </main>
  );
}
