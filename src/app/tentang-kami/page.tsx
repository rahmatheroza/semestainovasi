import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/PageHeader";
import { LegalityCard } from "@/components/sections/LegalityCard";
import { TeamSection } from "@/components/sections/TeamSection";
import { VisionMission } from "@/components/sections/VisionMission";
import { foundationInfo } from "@/data/foundation";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Profil kelembagaan, sejarah pendirian sejak 2021, visi dan misi, empat nilai utama, struktur kepengurusan, serta legalitas resmi Yayasan Semesta Inovasi.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: foundationInfo.name,
    url: "/tentang-kami",
    title: `Tentang Kami | ${foundationInfo.name}`,
    description:
      "Kenali sejarah, visi-misi, struktur Dewan Pembina, Pengurus Harian, Dewan Pengawas, dan dokumen legalitas resmi Yayasan Semesta Inovasi.",
  },
};

export default function TentangKamiPage() {
  return (
    <main id="main-content" className="flex-1">
      <PageHeader
        badge="Profil Kelembagaan"
        title={`Mengenal ${foundationInfo.name}`}
        description={foundationInfo.tagline}
        breadcrumbs={[{ label: "Tentang Kami" }]}
      />
      <VisionMission />
      <TeamSection />
      <LegalityCard />
    </main>
  );
}
