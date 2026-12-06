import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/PageHeader";
import { ProgramCatalog } from "@/components/sections/ProgramCatalog";
import { foundationInfo } from "@/data/foundation";

export const metadata: Metadata = {
  title: "Program Kerja",
  description:
    "Katalog lengkap program Yayasan Semesta Inovasi di bidang Pendidikan & Literasi, Pemberdayaan Masyarakat UMKM, serta Riset & Inovasi Sosial di Indonesia.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: foundationInfo.name,
    url: "/program",
    title: `Program Inovasi Sosial & Pemberdayaan | ${foundationInfo.name}`,
    description:
      "Telusuri inisiatif aktif dan selesai Yayasan Semesta Inovasi beserta indikator capaian dan wilayah dampingan.",
  },
};

export default function ProgramPage() {
  return (
    <main id="main-content" className="flex-1">
      <PageHeader
        badge="Katalog Program"
        title="Program Inovasi Sosial & Pemberdayaan"
        description="Telusuri inisiatif Yayasan Semesta Inovasi di bidang pendidikan dan literasi digital, penguatan ekonomi masyarakat, serta riset terapan berbasis kebutuhan lokal."
        breadcrumbs={[{ label: "Program" }]}
      />
      <ProgramCatalog />
    </main>
  );
}
