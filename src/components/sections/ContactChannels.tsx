"use client";

import * as React from "react";
import {
  Building2,
  Check,
  Clock,
  Copy,
  ExternalLink,
  HeartHandshake,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Send,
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
import { Separator } from "@/components/ui/separator";
import { foundationInfo } from "@/data/foundation";
import { cn } from "@/lib/utils";

function useCopyFeedback() {
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyText = React.useCallback(async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setCopiedKey(null);
      }, 1800);
    } catch {
      setCopiedKey(null);
    }
  }, []);

  return { copiedKey, copyText };
}

export function ContactChannels() {
  const { copiedKey, copyText } = useCopyFeedback();
  const { contact, bankAccounts, socialLinks } = foundationInfo;

  const googleMapsSearchUrl =
    "https://www.google.com/maps/search/?api=1&query=Jl.+Demang+Lebar+Daun+No.+48,+Palembang";
  const googleMapsEmbedUrl =
    "https://maps.google.com/maps?q=Jl.+Demang+Lebar+Daun+No.+48,+Lorok+Pakjo,+Palembang&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <div className="bg-background">
      {/* 3 Jalur Keterlibatan */}
      <section className="border-b border-border py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-2xl space-y-3">
            <Badge variant="secondary" className="px-3 py-1 text-xs">
              Jalur Keterlibatan
            </Badge>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Tiga Cara Berkolaborasi Bersama Kami
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Pilih jalur keterlibatan yang sesuai dengan peran Anda—mulai dari
              kemitraan institusi, kontribusi relawan lapangan, hingga dukungan
              donasi program.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Jalur 1: Kemitraan & CSR */}
            <Card className="flex h-full flex-col justify-between rounded-2xl border-border bg-card p-0 transition-all duration-300 hover:ring-primary/45">
              <div className="flex flex-1 flex-col gap-5 p-6">
                <CardHeader className="gap-3 p-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                      <Building2 className="size-5" />
                    </div>
                    <Badge variant="outline">Jalur 01</Badge>
                  </div>
                  <CardTitle className="font-heading text-xl font-bold text-foreground">
                    Kemitraan &amp; CSR Institusi
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col justify-between gap-4 p-0">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Terbuka bagi perusahaan, perguruan tinggi, lembaga
                    filantropi, dan komunitas yang ingin merancang program CSR,
                    hibah riset terapan, atau kolaborasi pendidikan daerah.
                  </p>

                  <div className="rounded-xl border border-border bg-muted/40 p-3.5">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      Email Proposal Kemitraan
                    </p>
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <a
                        href={`mailto:${contact.partnershipEmail}`}
                        className="truncate font-mono text-xs font-semibold text-foreground hover:text-primary hover:underline sm:text-sm"
                      >
                        {contact.partnershipEmail}
                      </a>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          copyText(
                            "partnership-email",
                            contact.partnershipEmail
                          )
                        }
                        aria-label="Salin email kemitraan"
                        className="h-7 shrink-0 cursor-pointer gap-1 rounded-full px-2.5 text-xs"
                      >
                        {copiedKey === "partnership-email" ? (
                          <>
                            <Check className="size-3.5 text-primary" />
                            <span className="text-primary">Tersalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </div>

              <CardFooter className="flex-wrap gap-2.5 px-6 py-4">
                <a
                  href={`mailto:${contact.partnershipEmail}?subject=Proposal%20Kemitraan%20-%20Yayasan%20Semesta%20Inovasi`}
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "h-10 flex-1 rounded-full px-4 text-sm font-medium"
                  )}
                >
                  <Mail className="size-4" />
                  <span>Kirim Proposal</span>
                </a>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-10 rounded-full px-4 text-sm font-medium"
                  )}
                >
                  <MessageCircle className="size-4 text-primary" />
                  <span>WhatsApp</span>
                </a>
              </CardFooter>
            </Card>

            {/* Jalur 2: Pendaftaran Relawan */}
            <Card className="flex h-full flex-col justify-between rounded-2xl border-border bg-card p-0 transition-all duration-300 hover:ring-primary/45">
              <div className="flex flex-1 flex-col gap-5 p-6">
                <CardHeader className="gap-3 p-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                      <HeartHandshake className="size-5" />
                    </div>
                    <Badge variant="outline">Jalur 02</Badge>
                  </div>
                  <CardTitle className="font-heading text-xl font-bold text-foreground">
                    Pendaftaran Relawan
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col justify-between gap-4 p-0">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Bergabung bersama lebih dari 140 relawan aktif—mulai dari
                    mahasiswa, guru, peneliti muda, hingga praktisi—untuk
                    mendampingi kelas literasi digital dan pemberdayaan UMKM.
                  </p>

                  <div className="space-y-2 rounded-xl border border-border bg-muted/40 p-3.5 text-xs text-muted-foreground">
                    <p className="font-semibold text-foreground">
                      Peran yang dibuka secara berkala:
                    </p>
                    <ul className="space-y-1">
                      <li>• Fasilitator Akademi Literasi Digital &amp; Pojok Baca</li>
                      <li>• Pendamping Kemasan &amp; Pencatatan UMKM</li>
                      <li>• Kontributor Riset Lapangan &amp; Dokumentasi</li>
                    </ul>
                  </div>
                </CardContent>
              </div>

              <CardFooter className="px-6 py-4">
                <a
                  href={contact.volunteerFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "h-10 w-full rounded-full px-4 text-sm font-medium"
                  )}
                >
                  <span>Daftar via Formulir Relawan</span>
                  <ExternalLink className="size-4" />
                </a>
              </CardFooter>
            </Card>

            {/* Jalur 3: Dukungan Donasi Program */}
            <Card className="flex h-full flex-col justify-between rounded-2xl border-primary/25 bg-gradient-to-b from-secondary/30 via-card to-card p-0 ring-1 ring-primary/15">
              <div className="flex flex-1 flex-col gap-5 p-6">
                <CardHeader className="gap-3 p-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <Landmark className="size-5" />
                    </div>
                    <Badge variant="secondary">Jalur 03</Badge>
                  </div>
                  <CardTitle className="font-heading text-xl font-bold text-foreground">
                    Dukungan Donasi Program
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col gap-3 p-0">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Seluruh donasi disalurkan langsung ke rekening resmi yayasan
                    (84% dialokasikan untuk kegiatan lapangan &amp; sarana
                    belajar).
                  </p>

                  <div className="space-y-3 pt-1">
                    {bankAccounts.map((account) => {
                      const isCopied = copiedKey === account.id;
                      return (
                        <div
                          key={account.id}
                          className="rounded-xl border border-border bg-background p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-semibold text-foreground">
                              {account.bank}
                            </p>
                            <span className="text-[11px] text-muted-foreground">
                              a.n. {account.accountHolder}
                            </span>
                          </div>
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <span className="font-mono text-base font-bold tracking-wider text-primary">
                              {account.accountNumber}
                            </span>
                            <Button
                              type="button"
                              variant={isCopied ? "secondary" : "outline"}
                              size="sm"
                              onClick={() =>
                                copyText(account.id, account.accountNumber)
                              }
                              aria-label={`Salin nomor rekening ${account.bank}`}
                              className="h-8 cursor-pointer gap-1.5 rounded-full px-3 text-xs font-semibold"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="size-3.5 text-primary" />
                                  <span className="text-primary">
                                    Tersalin!
                                  </span>
                                </>
                              ) : (
                                <>
                                  <Copy className="size-3.5" />
                                  <span>Salin</span>
                                </>
                              )}
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </div>

              <CardFooter className="px-6 py-4">
                <a
                  href={`${contact.whatsappUrl}?text=Halo%20Sekretariat%20Yayasan%20Semesta%20Inovasi%2C%20saya%20ingin%20konfirmasi%20dukungan%20donasi%20program.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-10 w-full rounded-full px-4 text-sm font-medium"
                  )}
                >
                  <Send className="size-4 text-primary" />
                  <span>Konfirmasi Donasi via WhatsApp</span>
                </a>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Informasi Sekretariat & Kontak Langsung (diadaptasi dari pola bordered ContactPage) */}
      <section className="border-b border-border bg-muted/35 py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
              {/* Box 1: Alamat Sekretariat */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 border-b border-border bg-muted/45 px-5 py-3.5">
                    <MapPin className="size-4 text-primary" />
                    <h3 className="font-heading text-sm font-bold tracking-wide text-foreground">
                      Alamat Sekretariat
                    </h3>
                  </div>
                  <div className="p-5">
                    <p className="text-sm leading-relaxed text-foreground">
                      {contact.address}
                    </p>
                  </div>
                </div>
                <div className="border-t border-border px-5 py-3.5 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-3.5 text-primary" />
                    {contact.operationalHours}
                  </span>
                </div>
              </div>

              {/* Box 2: Email Resmi */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 border-b border-border bg-muted/45 px-5 py-3.5">
                    <Mail className="size-4 text-primary" />
                    <h3 className="font-heading text-sm font-bold tracking-wide text-foreground">
                      Email Resmi
                    </h3>
                  </div>
                  <div className="space-y-3 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={`mailto:${contact.email}`}
                        className="break-all font-mono text-sm font-semibold text-foreground hover:text-primary hover:underline"
                      >
                        {contact.email}
                      </a>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => copyText("main-email", contact.email)}
                        aria-label="Salin email sekretariat"
                        className="h-8 shrink-0 cursor-pointer gap-1 rounded-full px-2.5 text-xs"
                      >
                        {copiedKey === "main-email" ? (
                          <>
                            <Check className="size-3.5 text-primary" />
                            <span className="text-primary">Tersalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </Button>
                    </div>
                    <a
                      href={`mailto:${contact.email}`}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "h-9 rounded-full px-4 text-xs font-medium"
                      )}
                    >
                      Kirim Email Sekarang
                    </a>
                  </div>
                </div>
                <div className="border-t border-border px-5 py-3.5 text-xs text-muted-foreground">
                  Untuk korespondensi umum, undangan, dan informasi program.
                </div>
              </div>

              {/* Box 3: WhatsApp & Kanal Sosial */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 border-b border-border bg-muted/45 px-5 py-3.5">
                    <MessageCircle className="size-4 text-primary" />
                    <h3 className="font-heading text-sm font-bold tracking-wide text-foreground">
                      WhatsApp &amp; Media Sosial
                    </h3>
                  </div>
                  <div className="space-y-3 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-sm font-semibold text-foreground hover:text-primary hover:underline"
                      >
                        {contact.whatsappDisplay}
                      </a>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          copyText("whatsapp-number", contact.whatsappDisplay)
                        }
                        aria-label="Salin nomor WhatsApp"
                        className="h-8 shrink-0 cursor-pointer gap-1 rounded-full px-2.5 text-xs"
                      >
                        {copiedKey === "whatsapp-number" ? (
                          <>
                            <Check className="size-3.5 text-primary" />
                            <span className="text-primary">Tersalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </Button>
                    </div>

                    <a
                      href={contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "default", size: "sm" }),
                        "h-9 rounded-full px-4 text-xs font-medium"
                      )}
                    >
                      <MessageCircle className="size-3.5" />
                      <span>Chat WhatsApp Admin</span>
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-border px-5 py-3.5">
                  {socialLinks.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Kunjungi ${social.platform} ${foundationInfo.name}`}
                      className="rounded-full border border-border bg-muted/50 px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      {social.platform}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Peta Lokasi Sekretariat */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-muted/35 px-6 py-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Lokasi Kantor Sekretariat
                </p>
                <h3 className="font-heading text-base font-bold text-foreground sm:text-lg">
                  {foundationInfo.name} — Kota {contact.city}
                </h3>
              </div>

              <a
                href={googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "h-9 rounded-full px-4 text-xs font-medium"
                )}
              >
                <span>Buka di Google Maps</span>
                <ExternalLink className="size-3.5" />
              </a>
            </div>

            <div className="relative aspect-[16/9] min-h-[260px] max-h-[420px] w-full bg-muted">
              <iframe
                title={`Peta Lokasi Sekretariat ${foundationInfo.name}`}
                src={googleMapsEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <Separator />
            <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-3.5 text-xs text-muted-foreground">
              <span>{contact.address}</span>
              <span>Jam layanan: {contact.operationalHours}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
