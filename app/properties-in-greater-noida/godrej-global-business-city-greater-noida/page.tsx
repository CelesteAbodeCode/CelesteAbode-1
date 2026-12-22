import type { Metadata } from "next";
import {
  GODREJ_DMIC_HERO_IMAGE,
  GODREJ_DMIC_PROJECT_NAME,
  GODREJ_DMIC_SLUG,
} from "@/lib/godrej-dmic-assets";
import { GodrejDmicPage } from "@/components/godrej-dmic/godrej-dmic-page";

const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.celesteabode.com";
const path = `/properties-in-greater-noida/${GODREJ_DMIC_SLUG}`;
const heroAbs = GODREJ_DMIC_HERO_IMAGE.startsWith("http")
  ? GODREJ_DMIC_HERO_IMAGE
  : `${site}${GODREJ_DMIC_HERO_IMAGE}`;

export const metadata: Metadata = {
  title: "Godrej Global Business City: Pre-Launch From Rs 1.35 Cr",
  description:
    "Godrej pre-launch in DMIC Greater Noida. 1, 2 and 3 BHK from Rs 1.35 Cr. EOI registration open. See configurations, price and location before launch.",
  keywords: [
    "Godrej Global Business City",
    "Godrej Properties Greater Noida pre launch",
    "DMIC Greater Noida",
    "1 BHK Greater Noida Godrej",
    "3 BHK Godrej DMIC",
  ],
  alternates: { canonical: `${site}${path}` },
  openGraph: {
    title: "Godrej Global Business City: Pre-Launch From Rs 1.35 Cr",
    description:
      "Godrej pre-launch in DMIC Greater Noida. 1, 2 and 3 BHK from Rs 1.35 Cr. EOI open.",
    url: `${site}${path}`,
    siteName: "Celeste Abode",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: heroAbs,
        width: 1600,
        height: 900,
        alt: "Godrej Global Business City in DMIC Greater Noida: premium residential apartments by Godrej Properties",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Godrej Global Business City: Pre-Launch From Rs 1.35 Cr",
    description: "DMIC Greater Noida. 1, 2 and 3 BHK from Rs 1.35 Cr. EOI open.",
    images: [heroAbs],
  },
};

export default function GodrejDmicPropertyPage() {
  return <GodrejDmicPage />;
}
