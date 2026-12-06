import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://semestainovasi.or.id"),
  title: {
    default:
      "Yayasan Semesta Inovasi — Merajut Kolaborasi, Menghadirkan Inovasi Sosial Berkelanjutan",
    template: "%s | Yayasan Semesta Inovasi",
  },
  description:
    "Yayasan Semesta Inovasi adalah lembaga nirlaba independen yang berfokus pada perluasan akses pendidikan berkualitas, pemberdayaan ekonomi masyarakat, dan riset terapan berbasis teknologi tepat guna di Indonesia.",
  keywords: [
    "Yayasan Semesta Inovasi",
    "lembaga nirlaba Indonesia",
    "literasi digital pelajar",
    "pemberdayaan UMKM",
    "riset dan inovasi sosial",
    "kemitraan CSR",
    "Palembang",
    "Sumatera Selatan",
  ],
  authors: [{ name: "Yayasan Semesta Inovasi" }],
  creator: "Yayasan Semesta Inovasi",
  publisher: "Yayasan Semesta Inovasi",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Yayasan Semesta Inovasi",
    url: "/",
    title:
      "Yayasan Semesta Inovasi — Merajut Kolaborasi, Menghadirkan Inovasi Sosial Berkelanjutan",
    description:
      "Lembaga nirlaba independen yang memperluas akses pendidikan berkualitas, pemberdayaan UMKM, serta riset terapan berbasis teknologi tepat guna di Indonesia.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Yayasan Semesta Inovasi — Inovasi Sosial Berkelanjutan",
    description:
      "Perluasan akses pendidikan berkualitas, pemberdayaan ekonomi masyarakat akar rumput, dan riset terapan di Indonesia.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <Navbar />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
