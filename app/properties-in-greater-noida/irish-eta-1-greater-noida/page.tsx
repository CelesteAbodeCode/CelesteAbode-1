import type { Metadata } from "next";
import { IRISH_ETA_1_HERO_IMAGE, IRISH_ETA_1_PROJECT_NAME, IRISH_ETA_1_SLUG } from "@/lib/irish-eta-1-assets";
import { IrishEta1Page } from "@/components/irish-eta-1/irish-eta-1-page";

const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.celesteabode.com";

export const metadata: Metadata = {
  title: "Irish ETA-1 Greater Noida: 3 & 4 BHK From Rs 8,500",
  description:
    "Irish Group pre-launch in Sector ETA-1. 3 and 4 BHK from Rs 8,500/sq ft + GST. EOI 25% and 25:25:25:25 plan. See club, sizes and early inventory.",
  alternates: { canonical: `${site}/properties-in-greater-noida/${IRISH_ETA_1_SLUG}` },
  openGraph: {
    title: "Irish ETA-1 Greater Noida: 3 & 4 BHK From Rs 8,500",
    description:
      "4 towers, 60,000 sq ft club, 12 ft ceilings. Pre-launch BSP from Rs 8,500/sq ft.",
    url: `${site}/properties-in-greater-noida/${IRISH_ETA_1_SLUG}`,
    siteName: "Celeste Abode",
    images: [
      {
        url: IRISH_ETA_1_HERO_IMAGE.startsWith("http")
          ? IRISH_ETA_1_HERO_IMAGE
          : `${site}${IRISH_ETA_1_HERO_IMAGE}`,
        width: 1600,
        height: 900,
        alt: `${IRISH_ETA_1_PROJECT_NAME} pre-launch`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Irish ETA-1 Greater Noida: 3 & 4 BHK From Rs 8,500",
    description: "Sector ETA-1 Greater Noida. Pre-launch BSP Rs 8,500/sq ft + GST. EOI open.",
    images: [
      IRISH_ETA_1_HERO_IMAGE.startsWith("http")
        ? IRISH_ETA_1_HERO_IMAGE
        : `${site}${IRISH_ETA_1_HERO_IMAGE}`,
    ],
  },
};

export default function IrishEta1PropertyPage() {
  return <IrishEta1Page />;
}
