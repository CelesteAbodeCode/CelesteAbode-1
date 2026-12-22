import type { Metadata } from "next";
import { ACE_PARKWAY_2_0_HERO_IMAGE, ACE_SECTOR_150_PROJECT_NAME, ACE_SECTOR_150_SLUG } from "@/lib/ace-parkway-2-0-assets";
import { AceParkway20Page } from "@/components/ace-parkway-2-0/ace-parkway-2-0-page";

const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.celesteabode.com";

export const metadata: Metadata = {
  title: "Ace Sector 150 Noida: Ultra-Luxury Pre-Launch From Rs 16,995",
  description:
    "ACE Group pre-launch in Sector 150. Ultra-luxury 3, 4 and 4.5 BHK from Rs 16,995/sq ft. EOI open. See towers, club and early allotment notes.",
  alternates: { canonical: `${site}/properties-in-noida/${ACE_SECTOR_150_SLUG}` },
  openGraph: {
    title: "Ace Sector 150 Noida: Ultra-Luxury Pre-Launch From Rs 16,995",
    description:
      "About 790 residences across 15 acres. Pre-launch BSP from Rs 16,995/sq ft. EOI open.",
    url: `${site}/properties-in-noida/${ACE_SECTOR_150_SLUG}`,
    siteName: "Celeste Abode",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: ACE_PARKWAY_2_0_HERO_IMAGE.startsWith("http")
          ? ACE_PARKWAY_2_0_HERO_IMAGE
          : `${site}${ACE_PARKWAY_2_0_HERO_IMAGE}`,
        width: 1600,
        height: 900,
        alt: `${ACE_SECTOR_150_PROJECT_NAME} pre-launch`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ace Sector 150 Noida: Ultra-Luxury Pre-Launch From Rs 16,995",
    description: "3, 4 and 4.5 BHK from Rs 16,995/sq ft. EOI open in Sector 150.",
    images: [
      ACE_PARKWAY_2_0_HERO_IMAGE.startsWith("http")
        ? ACE_PARKWAY_2_0_HERO_IMAGE
        : `${site}${ACE_PARKWAY_2_0_HERO_IMAGE}`,
    ],
  },
};

export default function AceParkway20PropertyPage() {
  return <AceParkway20Page />;
}
