import { PageHeader } from "@/components/layout/PageHeader";
import { LegalityCard } from "@/components/sections/LegalityCard";
import { TeamSection } from "@/components/sections/TeamSection";
import { VisionMission } from "@/components/sections/VisionMission";
import { foundationInfo } from "@/data/foundation";

export default function TentangKamiPage() {
  return (
    <main className="flex-1">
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
