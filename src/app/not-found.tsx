import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
  description:
    "Halaman yang Anda cari tidak tersedia di website resmi Yayasan Semesta Inovasi.",
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="relative flex flex-1 items-center justify-center overflow-hidden bg-background px-5 py-24 text-foreground sm:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/50 blur-3xl"
      />
      <div className="relative mx-auto max-w-xl text-center">
        <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-2xl border border-border bg-secondary/60 text-primary">
          <Compass className="size-7" />
        </div>

        <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs">
          404 — Halaman Tidak Ditemukan
        </Badge>

        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Jejak Halaman Tidak Tersedia
        </h1>

        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Tautan yang Anda tuju mungkin telah dipindahkan atau tidak tersedia.
          Silakan kembali ke beranda atau jelajahi program sosial Yayasan
          Semesta Inovasi.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-11 rounded-full px-6 text-sm font-medium"
            )}
          >
            <ArrowLeft className="size-4" />
            <span>Kembali ke Beranda</span>
          </Link>
          <Link
            href="/program"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-11 rounded-full px-6 text-sm font-medium"
            )}
          >
            <span>Lihat Program</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
