import type { Metadata } from "next";
import {
  RAMYUG_SIDDHARTH_VIHAR_HERO_ALT,
  RAMYUG_SIDDHARTH_VIHAR_HERO_IMAGE,
  RAMYUG_SIDDHARTH_VIHAR_PROJECT_NAME,
  RAMYUG_SIDDHARTH_VIHAR_SLUG,
} from "@/lib/ramyug-siddharth-vihar-assets";
import { RamyugSiddharthViharPage } from "@/components/ramyug-siddharth-vihar/ramyug-siddharth-vihar-page";

const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.celesteabode.com";
const path = `/properties-in-ghaziabad/${RAMYUG_SIDDHARTH_VIHAR_SLUG}`;
const heroAbs = RAMYUG_SIDDHARTH_VIHAR_HERO_IMAGE.startsWith("http")
  ? RAMYUG_SIDDHARTH_VIHAR_HERO_IMAGE
  : `${site}${RAMYUG_SIDDHARTH_VIHAR_HERO_IMAGE}`;

export const metadata: Metadata = {
  title: "Ramyug Siddharth Vihar: 2 & 3 BHK From Rs 7,999/sq ft",
  description:
    "EOI is open on Ramyug Siddharth Vihar. Pre-launch 2 and 3 BHK in Ghaziabad from Rs 7,999/sq ft. EOI from Rs 7 Lakh. See the brief before RERA.",
  keywords: [
    "Ramyug Siddharth Vihar",
    "Ramyug Builders Ghaziabad",
    "2 BHK Siddharth Vihar",
    "3 BHK Siddharth Vihar pre launch",
    "Siddharth Vihar Ghaziabad apartments",
  ],
  alternates: { canonical: `${site}${path}` },
  openGraph: {
    title: "Ramyug Siddharth Vihar: 2 & 3 BHK From Rs 7,999/sq ft",
    description:
      "EOI is open on Ramyug Siddharth Vihar. Pre-launch 2 and 3 BHK from Rs 7,999/sq ft. EOI from Rs 7 Lakh.",
    url: `${site}${path}`,
    siteName: "Celeste Abode",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: heroAbs,
        width: 1600,
        height: 900,
        alt: RAMYUG_SIDDHARTH_VIHAR_HERO_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramyug Siddharth Vihar: 2 & 3 BHK From Rs 7,999/sq ft",
    description:
      "2 and 3 BHK pre-launch in Siddharth Vihar from Rs 7,999/sq ft. EOI from Rs 7 Lakh.",
    images: [heroAbs],
  },
};

export default function RamyugSiddharthViharPropertyPage() {
  return <RamyugSiddharthViharPage />;
}
