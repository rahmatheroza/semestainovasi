import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-background px-6 py-24 text-foreground">
      <div className="max-w-xl space-y-6 text-center">
        <Badge variant="secondary">Yayasan Semesta Inovasi</Badge>
        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          Merajut Kolaborasi, Menghadirkan Inovasi Sosial Berkelanjutan
        </h1>
        <p className="text-muted-foreground">
          Fondasi proyek statis Next.js, Tailwind CSS, shadcn/ui, dan GSAP siap
          digunakan untuk pembangunan halaman pada fase berikutnya.
        </p>
        <div className="flex justify-center">
          <Button>Jelajahi Program</Button>
        </div>
      </div>
    </main>
  );
}
