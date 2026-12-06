import type { Metadata } from "next";

import { HomeLanding } from "@/components/sections/HomeLanding";
import { foundationInfo } from "@/data/foundation";

export const metadata: Metadata = {
  title: {
    absolute: `${foundationInfo.name} — ${foundationInfo.tagline}`,
  },
  description: foundationInfo.heroDescription,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: foundationInfo.name,
    url: "/",
    title: `${foundationInfo.name} — ${foundationInfo.tagline}`,
    description: foundationInfo.heroDescription,
  },
};

export default function Home() {
  return <HomeLanding />;
}
