import type { Metadata } from "next";
import { FUSION_VASUNDHARA_HERO_IMAGE } from "@/lib/fusion-vasundhara-assets";
import { FusionVasundharaPage } from "@/components/fusion-vasundhara/fusion-vasundhara-page";

const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.celesteabode.com";

export const metadata: Metadata = {
  title: "Fusion Vasundhara: 3, 3.5 & 4 BHK Pre-Launch Ghaziabad",
  description:
    "Fusion Vasundhara pre-launch in Sector 7. 3, 3.5 and 4 BHK from about Rs 8,945/sq ft. 3 BHK from about Rs 1.48 Cr. See price, EOI and location.",
  alternates: { canonical: `${site}/properties-in-ghaziabad/fusion-vasundhara` },
  openGraph: {
    title: "Fusion Vasundhara: 3, 3.5 & 4 BHK Pre-Launch Ghaziabad",
    description:
      "Fusion Vasundhara pre-launch in Sector 7. 3, 3.5 and 4 BHK. See price, EOI and location.",
    url: `${site}/properties-in-ghaziabad/fusion-vasundhara`,
    siteName: "Celeste Abode",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: FUSION_VASUNDHARA_HERO_IMAGE,
        width: 1920,
        height: 1080,
        alt: "Fusion Vasundhara, Sector 7 Vasundhara Ghaziabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fusion Vasundhara: 3, 3.5 & 4 BHK Pre-Launch Ghaziabad",
    description: "Sector 7 pre-launch. 3, 3.5 and 4 BHK from about Rs 8,945/sq ft.",
    images: [FUSION_VASUNDHARA_HERO_IMAGE],
  },
};

export default function FusionVasundharaPropertyPage() {
  return <FusionVasundharaPage />;
}
