import type { Metadata } from "next";
import {
  PRESTIGE_SECTOR_150_HERO_ALT,
  PRESTIGE_SECTOR_150_HERO_IMAGE,
  PRESTIGE_SECTOR_150_PROJECT_NAME,
  PRESTIGE_SECTOR_150_SLUG,
} from "@/lib/prestige-sector-150-assets";
import { PrestigeSector150Page } from "@/components/prestige-sector-150/prestige-sector-150-page";

const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.celesteabode.com";
const path = `/properties-in-noida/${PRESTIGE_SECTOR_150_SLUG}`;
const heroAbs = PRESTIGE_SECTOR_150_HERO_IMAGE.startsWith("http")
  ? PRESTIGE_SECTOR_150_HERO_IMAGE
  : `${site}${PRESTIGE_SECTOR_150_HERO_IMAGE}`;

export const metadata: Metadata = {
  title: "Prestige Sector 150 Noida: Pre-Launch 2, 3 & 4 BHK",
  description:
    "Prestige Group pre-launch on Noida Expressway. 2, 3 and 4 BHK in Sector 150. Expected Rs 18,500/sq ft. See sizes, price notes and what is still awaited.",
  keywords: [
    "Prestige Sector 150 Noida",
    "Prestige Group Noida",
    "Prestige Bougainvillea Gardens",
    "Sector 150 pre launch",
    "2 BHK Sector 150 Noida",
    "3 BHK Noida Expressway",
    "Prestige Estates Noida",
  ],
  alternates: { canonical: `${site}${path}` },
  openGraph: {
    title: "Prestige Sector 150 Noida: Pre-Launch 2, 3 & 4 BHK",
    description:
      "Prestige pre-launch in Sector 150. 2, 3 and 4 BHK. Expected Rs 18,500/sq ft. See the current brief.",
    url: `${site}${path}`,
    siteName: "Celeste Abode",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: heroAbs,
        width: 1600,
        height: 900,
        alt: PRESTIGE_SECTOR_150_HERO_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prestige Sector 150 Noida: Pre-Launch 2, 3 & 4 BHK",
    description: "Sector 150 pre-launch. 2, 3 and 4 BHK. Expected Rs 18,500/sq ft.",
    images: [heroAbs],
  },
};

export default function PrestigeSector150PropertyPage() {
  return <PrestigeSector150Page />;
}
