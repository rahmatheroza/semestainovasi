"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Compass,
  Lightbulb,
  ShieldCheck,
  Sprout,
  Target,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { foundationInfo } from "@/data/foundation";
import type { FoundationValue } from "@/types";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const VALUE_ICONS: Record<
  FoundationValue["icon"],
  React.ComponentType<{ className?: string }>
> = {
  shield: ShieldCheck,
  users: Users,
  lightbulb: Lightbulb,
  sprout: Sprout,
};

export function VisionMission() {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-about-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        });
      });
    }, el);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef}>
      {/* Sejarah Singkat */}
      <section className="border-b border-border bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div data-about-reveal className="space-y-4 lg:col-span-4">
              <Badge variant="secondary" className="px-3 py-1 text-xs">
                Sejarah Singkat
              </Badge>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Lahir dari gerakan kolaborasi lintas disiplin sejak{" "}
                {foundationInfo.foundedYear}.
              </h2>
              <div className="inline-flex items-center gap-3 rounded-2xl border border-border bg-muted/50 px-4 py-3">
                <span className="font-heading text-2xl font-bold text-primary">
                  {foundationInfo.foundedYear}
                </span>
                <Separator orientation="vertical" className="h-7" />
                <span className="text-xs leading-snug text-muted-foreground">
                  Tahun berdiri &amp; mulai beroperasinya inisiatif sosial di
                  Sumatera Selatan
                </span>
              </div>
            </div>

            <div data-about-reveal className="space-y-6 lg:col-span-8">
              <p className="text-base leading-relaxed text-foreground/90 sm:text-lg sm:leading-relaxed">
                {foundationInfo.history}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {foundationInfo.heroDescription}
              </p>
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-card p-4">
                  <p className="text-xs font-medium text-muted-foreground">
                    Fokus Pendidikan
                  </p>
                  <p className="mt-1 font-heading text-sm font-semibold text-foreground">
                    Literasi Digital &amp; Pojok Baca Daerah
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-card p-4">
                  <p className="text-xs font-medium text-muted-foreground">
                    Fokus Ekonomi
                  </p>
                  <p className="mt-1 font-heading text-sm font-semibold text-foreground">
                    UMKM Pangan &amp; Koperasi Wastra
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-card p-4">
                  <p className="text-xs font-medium text-muted-foreground">
                    Fokus Riset
                  </p>
                  <p className="mt-1 font-heading text-sm font-semibold text-foreground">
                    Teknologi Tepat Guna &amp; Iklim
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="border-b border-border bg-muted/40 py-14 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div data-about-reveal className="lg:col-span-5">
              <Card className="h-full border-primary/20 bg-gradient-to-br from-secondary/55 via-card to-card p-6 ring-1 ring-primary/15 sm:p-8">
                <CardContent className="flex h-full flex-col justify-between gap-6 p-0">
                  <div className="space-y-4">
                    <div className="inline-flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <Compass className="size-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        Visi Yayasan
                      </p>
                      <h2 className="mt-2 font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl">
                        Arah Besar Kelembagaan
                      </h2>
                    </div>
                    <p className="text-base leading-relaxed text-foreground/90 sm:text-lg">
                      “{foundationInfo.vision}”
                    </p>
                  </div>
                  <div className="border-t border-primary/15 pt-4 text-xs text-muted-foreground">
                    {foundationInfo.tagline}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div data-about-reveal className="lg:col-span-7">
              <Card className="h-full p-6 sm:p-8">
                <CardContent className="space-y-6 p-0">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex size-10 items-center justify-center rounded-xl bg-secondary text-primary">
                      <Target className="size-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        Misi Strategis
                      </p>
                      <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                        Empat Pilar Pergerakan Kami
                      </h2>
                    </div>
                  </div>

                  <ol className="divide-y divide-border">
                    {foundationInfo.missions.map((mission, index) => (
                      <li
                        key={mission}
                        className="flex items-start gap-4 py-4 first:pt-1 last:pb-0"
                      >
                        <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary font-heading text-xs font-bold text-secondary-foreground">
                          0{index + 1}
                        </span>
                        <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                          {mission}
                        </p>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Nilai Utama */}
      <section className="border-b border-border bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <div data-about-reveal className="mb-10 max-w-2xl space-y-3">
            <Badge variant="secondary" className="px-3 py-1 text-xs">
              Nilai Organisasi
            </Badge>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Prinsip Kerja yang Menjaga Amanah Publik
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Empat nilai dasar ini menjadi pijakan dalam merancang program,
              bermitra dengan institusi, dan mendampingi masyarakat di lapangan.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {foundationInfo.values.map((value, idx) => {
              const IconComponent = VALUE_ICONS[value.icon];
              return (
                <Card
                  key={value.id}
                  data-about-reveal
                  className="group p-6 transition-all duration-300 hover:ring-primary/40"
                >
                  <CardContent className="flex h-full flex-col justify-between gap-5 p-0">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex size-11 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <IconComponent className="size-5" />
                      </div>
                      <span className="font-heading text-xs font-semibold text-muted-foreground">
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-heading text-base font-bold text-foreground sm:text-lg">
                        {value.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {value.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
