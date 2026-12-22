import type { Metadata } from "next";
import {
  TT_INDIRAPURAM_HERO_ALT,
  TT_INDIRAPURAM_HERO_IMAGE,
  TT_INDIRAPURAM_PROJECT_NAME,
  TT_INDIRAPURAM_SLUG,
} from "@/lib/tt-indirapuram-assets";
import { TtIndirapuramPage } from "@/components/tt-indirapuram/tt-indirapuram-page";

const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.celesteabode.com";
const path = `/properties-in-ghaziabad/${TT_INDIRAPURAM_SLUG}`;
const heroAbs = TT_INDIRAPURAM_HERO_IMAGE.startsWith("http")
  ? TT_INDIRAPURAM_HERO_IMAGE
  : `${site}${TT_INDIRAPURAM_HERO_IMAGE}`;

export const metadata: Metadata = {
  title: "T&T Indirapuram Pre-Launch: 3 BHK From Rs 1.94 Cr",
  description:
    "See T&T Indirapuram Phase 2 before public launch. 3 BHK from Rs 1.94 Cr. BSP Rs 9,499/sq ft. Layouts, price and brochure inside.",
  keywords: [
    "T&T Indirapuram",
    "T&T Group Ghaziabad",
    "3 BHK Indirapuram",
    "Indirapuram Ghaziabad pre launch",
    "T and T Indirapuram Phase 2",
  ],
  alternates: { canonical: `${site}${path}` },
  openGraph: {
    title: "T&T Indirapuram Pre-Launch: 3 BHK From Rs 1.94 Cr",
    description:
      "See T&T Indirapuram Phase 2 before public launch. 3 BHK in Indirapuram from Rs 1.94 Cr. Pre-launch BSP Rs 9,499/sq ft.",
    url: `${site}${path}`,
    siteName: "Celeste Abode",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: heroAbs,
        width: 1600,
        height: 900,
        alt: TT_INDIRAPURAM_HERO_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "T&T Indirapuram Pre-Launch: 3 BHK From Rs 1.94 Cr",
    description:
      "3 BHK pre-launch in Indirapuram from Rs 1.94 Cr. Pre-launch BSP Rs 9,499/sq ft. See layouts and price.",
    images: [heroAbs],
  },
};

export default function TtIndirapuramPropertyPage() {
  return <TtIndirapuramPage />;
}
