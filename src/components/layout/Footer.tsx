"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";

import { BrandMark } from "@/components/layout/BrandMark";
import { foundationInfo } from "@/data/foundation";

export function Footer() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[#0b1f1c] pt-16 text-[#eef5f3] sm:pt-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-5 lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight text-white"
            >
              <BrandMark className="size-7 text-[#5eead4]" />
              <span>{foundationInfo.name}</span>
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-[#eef5f3]/75">
              {foundationInfo.heroDescription}
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-[#99f6e4]">
              <span
                className="size-2 animate-pulse rounded-full bg-[#5eead4]"
                aria-hidden="true"
              />
              <span>{foundationInfo.legality.status}</span>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {foundationInfo.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#eef5f3]/85 transition-colors hover:border-[#5eead4]/50 hover:text-[#99f6e4]"
                >
                  {social.platform}: {social.handle}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#eef5f3]/50">
                Navigasi
              </p>
              <ul className="space-y-2.5 text-sm">
                {foundationInfo.navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#eef5f3]/85 transition-colors hover:text-[#99f6e4]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#eef5f3]/50">
                Bidang &amp; Aksi
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/program"
                    className="text-[#eef5f3]/85 transition-colors hover:text-[#99f6e4]"
                  >
                    Pendidikan &amp; Literasi
                  </Link>
                </li>
                <li>
                  <Link
                    href="/program"
                    className="text-[#eef5f3]/85 transition-colors hover:text-[#99f6e4]"
                  >
                    Pemberdayaan Masyarakat
                  </Link>
                </li>
                <li>
                  <Link
                    href="/program"
                    className="text-[#eef5f3]/85 transition-colors hover:text-[#99f6e4]"
                  >
                    Riset &amp; Inovasi Sosial
                  </Link>
                </li>
                <li>
                  <Link
                    href="/kontak"
                    className="text-[#eef5f3]/85 transition-colors hover:text-[#99f6e4]"
                  >
                    Kemitraan &amp; Relawan
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#eef5f3]/50">
                Sekretariat
              </p>
              <ul className="space-y-3 text-sm text-[#eef5f3]/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-[#5eead4]" />
                  <span className="leading-relaxed">
                    {foundationInfo.contact.address}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="size-4 shrink-0 text-[#5eead4]" />
                  <a
                    href={`mailto:${foundationInfo.contact.email}`}
                    className="break-all transition-colors hover:text-[#99f6e4]"
                  >
                    {foundationInfo.contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="size-4 shrink-0 text-[#5eead4]" />
                  <a
                    href={foundationInfo.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#99f6e4]"
                  >
                    {foundationInfo.contact.whatsappDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-12 select-none overflow-hidden text-center font-heading text-[clamp(2.25rem,8.5vw,7rem)] font-bold leading-none tracking-tighter text-transparent bg-gradient-to-b from-[#5eead4]/25 to-transparent bg-clip-text"
        >
          SEMESTA INOVASI
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 py-6 text-xs text-[#eef5f3]/65 sm:text-sm">
          <p>
            © {new Date().getFullYear()} {foundationInfo.name}. Seluruh hak
            cipta dilindungi.
          </p>
          <p className="hidden sm:block">{foundationInfo.tagline}</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#eef5f3] transition-colors hover:text-[#99f6e4]"
          >
            <span>Kembali ke atas</span>
            <ArrowUp className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
