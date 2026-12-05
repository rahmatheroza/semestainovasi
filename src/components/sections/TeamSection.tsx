"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BriefcaseBusiness, Shield, UsersRound } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { boardMembers } from "@/data/team";
import type { BoardMember } from "@/types";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const DIVISION_ORDER: Array<{
  division: BoardMember["division"];
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    division: "Dewan Pembina",
    subtitle:
      "Organ pengarah kebijakan strategis dan penjaga visi kelembagaan.",
    icon: Shield,
  },
  {
    division: "Pengurus Harian",
    subtitle:
      "Pelaksana manajemen operasional, program lapangan, dan kemitraan.",
    icon: BriefcaseBusiness,
  },
  {
    division: "Dewan Pengawas",
    subtitle:
      "Organ pengawasan independen untuk kepatuhan hukum, etika, dan audit.",
    icon: UsersRound,
  },
];

function getInitials(fullName: string): string {
  const cleanName = fullName.split(",")[0] ?? fullName;
  const ignoredTitles = new Set([
    "Prof.",
    "Dr.",
    "Ir.",
    "Dra.",
    "Drs.",
    "Hj.",
    "H.",
  ]);
  const words = cleanName
    .split(" ")
    .filter((word) => word.length > 0 && !ignoredTitles.has(word));
  if (words.length === 0) return "SI";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function TeamSection() {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-team-card]", {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.06,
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
    <section
      ref={sectionRef}
      className="border-b border-border bg-muted/35 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-3">
            <Badge variant="secondary" className="px-3 py-1 text-xs">
              Struktur Organisasi
            </Badge>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Susunan Kepengurusan Yayasan
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Dikelola secara kolektif oleh organ pembina, pengurus harian, dan
              pengawas sesuai tata kelola lembaga nirlaba di Indonesia.
            </p>
          </div>
          <p className="text-xs font-medium text-muted-foreground">
            Total {boardMembers.length} pengurus aktif lintas tiga organ
          </p>
        </div>

        <div className="space-y-12">
          {DIVISION_ORDER.map(({ division, subtitle, icon: DivIcon }) => {
            const members = boardMembers.filter(
              (member) => member.division === division
            );
            if (members.length === 0) return null;

            return (
              <div key={division} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex size-9 items-center justify-center rounded-lg bg-secondary text-primary">
                      <DivIcon className="size-4" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-foreground sm:text-xl">
                        {division}
                      </h3>
                      <p className="text-xs text-muted-foreground sm:text-sm">
                        {subtitle}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className="px-2.5 py-0.5 text-xs">
                    {members.length} Pengurus
                  </Badge>
                </div>

                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {members.map((member) => (
                    <li key={member.id} data-team-card className="flex">
                      <Card className="w-full p-5 transition-all duration-300 hover:ring-primary/45">
                        <CardContent className="flex h-full flex-col justify-between gap-4 p-0">
                          <div className="space-y-3.5">
                            <div className="flex items-center justify-between gap-3">
                              <div className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary font-heading text-sm font-bold text-primary">
                                {getInitials(member.name)}
                              </div>
                              <Badge
                                variant="secondary"
                                className="max-w-[72%] truncate px-2.5 py-0.5 text-[11px]"
                              >
                                {member.role}
                              </Badge>
                            </div>

                            <h4 className="font-heading text-base font-semibold leading-snug text-foreground">
                              {member.name}
                            </h4>
                          </div>

                          <div className="space-y-2.5">
                            <Separator />
                            <div>
                              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                                Fokus Keahlian
                              </p>
                              <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                                {member.expertise}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
