import Link from "next/link";
import {
  ArrowRight,
  Building2,
  FileCheck2,
  Landmark,
  Scale,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { foundationInfo } from "@/data/foundation";
import { cn } from "@/lib/utils";

export function LegalityCard() {
  const { legality, contact } = foundationInfo;

  const legalEntries = [
    {
      label: "Nama Badan Hukum",
      value: legality.legalName,
      icon: Building2,
      mono: false,
    },
    {
      label: "Akta Pendirian Notaris",
      value: legality.deedNumber,
      icon: Scale,
      mono: false,
    },
    {
      label: "Pengesahan Kemenkumham RI",
      value: legality.ministryApproval,
      icon: FileCheck2,
      mono: false,
    },
    {
      label: "NPWP Yayasan",
      value: legality.npwp,
      icon: Landmark,
      mono: true,
    },
  ];

  return (
    <section className="bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <Card className="overflow-hidden border-border bg-card ring-1 ring-border">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-6 border-b border-border bg-secondary/35 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
              <div className="space-y-4">
                <Badge variant="default" className="px-3 py-1 text-xs">
                  Legalitas &amp; Akuntabilitas
                </Badge>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Terdaftar Resmi &amp; Transparan
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Seluruh kerja sama program, hibah riset, dan kemitraan CSR
                  dijalankan di bawah payung hukum resmi dengan pelaporan
                  dampak berkala.
                </p>
              </div>

              <div className="space-y-3 rounded-xl border border-primary/20 bg-background/80 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Domisili Hukum &amp; Sekretariat
                </p>
                <p className="text-sm leading-relaxed text-foreground">
                  {contact.address}
                </p>
                <p className="text-xs text-muted-foreground">
                  Status: {legality.status}
                </p>
              </div>
            </div>

            <CardContent className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7">
              <dl className="divide-y divide-border">
                {legalEntries.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex flex-col gap-1.5 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                    >
                      <dt className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground sm:w-56 sm:shrink-0">
                        <Icon className="size-4 text-primary" />
                        <span>{item.label}</span>
                      </dt>
                      <dd
                        className={cn(
                          "text-sm font-semibold text-foreground sm:text-right",
                          item.mono && "font-mono tracking-wide"
                        )}
                      >
                        {item.value}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Membutuhkan salinan dokumen legalitas untuk keperluan
                  administrasi kemitraan CSR?
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <Link
                    href="/program"
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "h-10 rounded-full px-4 text-sm"
                    )}
                  >
                    Lihat Program
                  </Link>
                  <Link
                    href="/kontak"
                    className={cn(
                      buttonVariants({ variant: "default" }),
                      "h-10 rounded-full px-5 text-sm"
                    )}
                  >
                    <span>Ajukan Kemitraan</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </CardContent>
          </div>
        </Card>
      </div>
    </section>
  );
}
