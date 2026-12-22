import type { Metadata } from "next";
import {
  PRATEEK_SECTOR_150_HERO_IMAGE,
  PRATEEK_SECTOR_150_PROJECT_NAME,
  PRATEEK_SECTOR_150_SLUG,
} from "@/lib/prateek-sector-150-assets";
import { PrateekSector150Page } from "@/components/prateek-sector-150/prateek-sector-150-page";

const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.celesteabode.com";

export const metadata: Metadata = {
  title: "Prateek Sector 150: Art Deco Pre-Launch From Rs 16,500",
  description:
    "Prateek Group pre-launch in Sector 150, Noida. 3 and 4 BHK + servant from Rs 16,500/sq ft. EOI Rs 10 Lakh. See Art Deco 2.0 details before launch.",
  alternates: { canonical: `${site}/properties-in-noida/${PRATEEK_SECTOR_150_SLUG}` },
  openGraph: {
    title: "Prateek Sector 150: Art Deco Pre-Launch From Rs 16,500",
    description:
      "3 and 4 BHK + servant in Sector 150. Pre-launch BSP from Rs 16,500/sq ft. EOI open.",
    url: `${site}/properties-in-noida/${PRATEEK_SECTOR_150_SLUG}`,
    siteName: "Celeste Abode",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: PRATEEK_SECTOR_150_HERO_IMAGE.startsWith("http")
          ? PRATEEK_SECTOR_150_HERO_IMAGE
          : `${site}${PRATEEK_SECTOR_150_HERO_IMAGE}`,
        width: 1600,
        height: 900,
        alt: `${PRATEEK_SECTOR_150_PROJECT_NAME} pre-launch`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prateek Sector 150: Art Deco Pre-Launch From Rs 16,500",
    description: "Sector 150 pre-launch. BSP Rs 16,500/sq ft. EOI Rs 10 Lakh.",
    images: [
      PRATEEK_SECTOR_150_HERO_IMAGE.startsWith("http")
        ? PRATEEK_SECTOR_150_HERO_IMAGE
        : `${site}${PRATEEK_SECTOR_150_HERO_IMAGE}`,
    ],
  },
};

export default function PrateekSector150PropertyPage() {
  return <PrateekSector150Page />;
}
