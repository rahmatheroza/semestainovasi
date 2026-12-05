export type ProgramCategory =
  | "Pendidikan & Literasi"
  | "Pemberdayaan Masyarakat"
  | "Riset & Inovasi Sosial";

export interface ProgramItem {
  id: string;
  slug: string;
  title: string;
  category: ProgramCategory;
  status: "Sedang Berjalan" | "Selesai";
  summary: string;
  objectives: string[];
  targetBeneficiaries: string;
  location: string;
  period: string;
  impactMetric: string;
  featured: boolean;
}

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  division: "Dewan Pembina" | "Pengurus Harian" | "Dewan Pengawas";
  expertise: string;
}

export interface NewsArticle {
  slug: string;
  title: string;
  category: "Berita Kegiatan" | "Cerita Dampak" | "Publikasi";
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  content: string[];
}

export interface ImpactStat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  description: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  sector: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: "Instagram" | "LinkedIn" | "YouTube";
  handle: string;
  url: string;
}

export interface FoundationValue {
  id: string;
  title: string;
  description: string;
  icon: "shield" | "users" | "lightbulb" | "sprout";
}

export interface FoundationLegality {
  legalName: string;
  deedNumber: string;
  ministryApproval: string;
  npwp: string;
  status: string;
}

export interface BankAccount {
  id: string;
  bank: string;
  accountNumber: string;
  accountHolder: string;
}

export interface FoundationInfo {
  name: string;
  shortName: string;
  tagline: string;
  heroDescription: string;
  foundedYear: number;
  history: string;
  vision: string;
  missions: string[];
  values: FoundationValue[];
  legality: FoundationLegality;
  contact: {
    address: string;
    city: string;
    timeZone: string;
    operationalHours: string;
    email: string;
    partnershipEmail: string;
    whatsappDisplay: string;
    whatsappUrl: string;
    volunteerFormUrl: string;
  };
  socialLinks: SocialLink[];
  bankAccounts: BankAccount[];
  navLinks: NavLinkItem[];
}
