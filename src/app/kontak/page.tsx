import { PageHeader } from "@/components/layout/PageHeader";
import { ContactChannels } from "@/components/sections/ContactChannels";

export default function KontakPage() {
  return (
    <main className="flex-1">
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
