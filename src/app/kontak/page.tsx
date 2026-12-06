import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/PageHeader";
import { ContactChannels } from "@/components/sections/ContactChannels";
import { foundationInfo } from "@/data/foundation";

export const metadata: Metadata = {
  title: "Kontak & Kolaborasi",
  description:
    "Hubungi sekretariat Yayasan Semesta Inovasi di Palembang untuk kemitraan CSR institusi, pendaftaran relawan program, serta rekening donasi resmi BSI dan Bank Mandiri.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: foundationInfo.name,
    url: "/kontak",
    title: `Kontak & Keterlibatan | ${foundationInfo.name}`,
    description:
      "Tiga jalur kolaborasi bersama Yayasan Semesta Inovasi: Kemitraan CSR, Relawan Lapangan, dan Dukungan Donasi Program.",
  },
};

export default function KontakPage() {
  return (
    <main id="main-content" className="flex-1">
      <PageHeader
        badge="Kontak & Keterlibatan"
        title="Mari Merajut Kolaborasi Nyata"
        description="Hubungi sekretariat Yayasan Semesta Inovasi untuk pengajuan kemitraan CSR institusi, pendaftaran relawan lapangan, maupun konfirmasi dukungan program."
        breadcrumbs={[{ label: "Kontak" }]}
      />
      <ContactChannels />
    </main>
  );
}
