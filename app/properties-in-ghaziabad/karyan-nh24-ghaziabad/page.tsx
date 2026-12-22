import type { Metadata } from "next";
import { KARYAN_NH24_PROJECT_NAME, KARYAN_NH24_SLUG, KARYAN_RESIDENCES_NH24_HERO_IMAGE } from "@/lib/karyan-residences-nh24-assets";
import { KaryanResidencesNh24Page } from "@/components/karyan-residences-nh24/karyan-residences-nh24-page";

const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.celesteabode.com";

export const metadata: Metadata = {
  title: "Karyan NH-24 Ghaziabad: 2 & 3 BHK From Rs 6,400/sq ft",
  description:
    "Karyan pre-launch on NH-24. 2, 2+Study and 3 BHK from Rs 6,400/sq ft. EOI Rs 5 Lakh and 25x4 plan. See Mivan homes, price and payment plan.",
  alternates: { canonical: `${site}/properties-in-ghaziabad/${KARYAN_NH24_SLUG}` },
  openGraph: {
    title: "Karyan NH-24 Ghaziabad: 2 & 3 BHK From Rs 6,400/sq ft",
    description:
      "10 towers across 8.5 acres. Pre-launch BSP from Rs 6,400/sq ft. EOI Rs 5 Lakh.",
    url: `${site}/properties-in-ghaziabad/${KARYAN_NH24_SLUG}`,
    siteName: "Celeste Abode",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: KARYAN_RESIDENCES_NH24_HERO_IMAGE,
        width: 1600,
        height: 900,
        alt: `${KARYAN_NH24_PROJECT_NAME} pre-launch`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karyan NH-24 Ghaziabad: 2 & 3 BHK From Rs 6,400/sq ft",
    description: "2, 2+Study and 3 BHK from Rs 6,400/sq ft. EOI Rs 5 Lakh.",
    images: [KARYAN_RESIDENCES_NH24_HERO_IMAGE],
  },
};

export default function KaryanResidencesNh24PropertyPage() {
  return <KaryanResidencesNh24Page />;
}
