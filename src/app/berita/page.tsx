import { PageHeader } from "@/components/layout/PageHeader";
import { NewsCatalog } from "@/components/sections/NewsCatalog";

export default function BeritaPage() {
  return (
    <main className="flex-1">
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
