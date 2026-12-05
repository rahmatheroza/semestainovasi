import { PageHeader } from "@/components/layout/PageHeader";
import { ProgramCatalog } from "@/components/sections/ProgramCatalog";

export default function ProgramPage() {
  return (
    <main className="flex-1">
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
