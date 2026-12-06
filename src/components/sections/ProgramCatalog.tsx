"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { programs } from "@/data/programs";
import { cn } from "@/lib/utils";
import type { ProgramCategory, ProgramItem } from "@/types";

type CategoryFilter = "Semua Program" | ProgramCategory;

const FILTER_OPTIONS: CategoryFilter[] = [
  "Semua Program",
  "Pendidikan & Literasi",
  "Pemberdayaan Masyarakat",
  "Riset & Inovasi Sosial",
];

export function ProgramCatalog() {
  const [selectedCategory, setSelectedCategory] =
    React.useState<CategoryFilter>("Semua Program");
  const [selectedProgram, setSelectedProgram] =
    React.useState<ProgramItem | null>(null);

  const filteredPrograms = React.useMemo(() => {
    if (selectedCategory === "Semua Program") {
      return programs;
    }
    return programs.filter((program) => program.category === selectedCategory);
  }, [selectedCategory]);

  const getCount = (category: CategoryFilter) => {
    if (category === "Semua Program") return programs.length;
    return programs.filter((program) => program.category === category).length;
  };

  return (
    <section className="bg-background py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        {/* Filter Bar */}
        <div className="mb-10 flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter kategori program"
            className="flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = selectedCategory === category;
              const count = getCount(category);

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:bg-muted/70 hover:text-foreground"
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-xs font-semibold",
                      isActive
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="text-xs font-medium text-muted-foreground sm:text-sm"
          >
            Menampilkan{" "}
            <span className="font-semibold text-foreground">
              {filteredPrograms.length}
            </span>{" "}
            dari {programs.length} program terdaftar
          </p>
        </div>

        {/* Grid Program Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map((program) => {
            const isOngoing = program.status === "Sedang Berjalan";

            return (
              <Card
                key={program.id}
                className="flex h-full flex-col justify-between rounded-2xl border-border bg-card p-0 transition-all duration-300 hover:ring-primary/45"
              >
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <CardHeader className="gap-3 p-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="secondary" className="px-2.5 py-0.5">
                        {program.category}
                      </Badge>
                      <Badge
                        variant="outline"
                        className={cn(
                          "px-2.5 py-0.5 text-[11px] font-semibold",
                          isOngoing
                            ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
                            : "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200"
                        )}
                      >
                        {program.status}
                      </Badge>
                    </div>

                    <CardTitle className="font-heading text-lg font-bold leading-snug text-foreground">
                      {program.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col justify-between gap-5 p-0">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {program.summary}
                    </p>

                    <div className="space-y-2.5 border-t border-border pt-4 text-xs text-muted-foreground">
                      <div className="flex items-start gap-2">
                        <Users className="mt-0.5 size-3.5 shrink-0 text-primary" />
                        <span>
                          <strong className="font-medium text-foreground">
                            Penerima Manfaat:
                          </strong>{" "}
                          {program.targetBeneficiaries}
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="mt-0.5 size-3.5 shrink-0 text-primary" />
                        <span>
                          <strong className="font-medium text-foreground">
                            Wilayah:
                          </strong>{" "}
                          {program.location}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </div>

                <CardFooter className="justify-between gap-3 px-6 py-4">
                  <span className="text-xs font-medium text-muted-foreground">
                    {program.period}
                  </span>
                  <Button
                    type="button"
                    variant="default"
                    size="sm"
                    onClick={() => setSelectedProgram(program)}
                    className="h-9 cursor-pointer rounded-full px-4 text-xs font-medium"
                  >
                    <span>Lihat Rincian</span>
                    <ArrowRight className="size-3.5" />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Bottom Collaboration Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-muted/50 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Kolaborasi Program &amp; CSR
            </p>
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              Tertarik bermitra atau mereplikasi program di daerah Anda?
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Tim Program Yayasan Semesta Inovasi terbuka untuk diskusi skema
              kemitraan institusi, riset terapan, dan pelibatan relawan.
            </p>
          </div>
          <Link
            href="/kontak"
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-11 shrink-0 rounded-full px-6 text-sm font-medium"
            )}
          >
            <span>Hubungi Tim Program</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>

      {/* Modal Detail Program */}
      <Dialog
        open={Boolean(selectedProgram)}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedProgram(null);
          }
        }}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto p-6 sm:max-w-2xl">
          {selectedProgram ? (
            <>
              <DialogHeader className="gap-3 pr-8">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="px-2.5 py-0.5">
                    {selectedProgram.category}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={cn(
                      "px-2.5 py-0.5 text-[11px] font-semibold",
                      selectedProgram.status === "Sedang Berjalan"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
                        : "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200"
                    )}
                  >
                    {selectedProgram.status}
                  </Badge>
                </div>

                <DialogTitle className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl">
                  {selectedProgram.title}
                </DialogTitle>
                <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
                  {selectedProgram.summary}
                </DialogDescription>
              </DialogHeader>

              <Separator />

              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-border bg-muted/40 p-3.5">
                    <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Calendar className="size-3.5 text-primary" />
                      <span>Periode</span>
                    </p>
                    <p className="mt-1 text-xs font-semibold leading-snug text-foreground sm:text-sm">
                      {selectedProgram.period}
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-muted/40 p-3.5">
                    <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <MapPin className="size-3.5 text-primary" />
                      <span>Lokasi</span>
                    </p>
                    <p className="mt-1 text-xs font-semibold leading-snug text-foreground sm:text-sm">
                      {selectedProgram.location}
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-muted/40 p-3.5">
                    <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Users className="size-3.5 text-primary" />
                      <span>Penerima Manfaat</span>
                    </p>
                    <p className="mt-1 text-xs font-semibold leading-snug text-foreground sm:text-sm">
                      {selectedProgram.targetBeneficiaries}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h4 className="flex items-center gap-2 font-heading text-sm font-bold text-foreground">
                    <Target className="size-4 text-primary" />
                    <span>Tujuan Utama Program</span>
                  </h4>
                  <ul className="space-y-2">
                    {selectedProgram.objectives.map((objective) => (
                      <li
                        key={objective}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-primary/25 bg-secondary/45 p-4">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    <Sparkles className="size-3.5" />
                    <span>Indikator Capaian &amp; Dampak</span>
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-foreground">
                    {selectedProgram.impactMetric}
                  </p>
                </div>
              </div>

              <DialogFooter className="-mx-6 -mb-6 mt-2 px-6 py-4">
                <DialogClose
                  render={
                    <Button
                      type="button"
                      variant="outline"
                      className="cursor-pointer rounded-full px-5"
                    />
                  }
                >
                  Tutup
                </DialogClose>
                <Link
                  href="/kontak"
                  onClick={() => setSelectedProgram(null)}
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "rounded-full px-5"
                  )}
                >
                  <span>Dukung / Bermitra</span>
                  <ArrowRight className="size-4" />
                </Link>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
