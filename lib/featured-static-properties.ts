import { Property } from "@/types/property";

import { FUSION_VASUNDHARA_HERO_IMAGE } from "@/lib/fusion-vasundhara-assets";
import { ACE_PARKWAY_2_0_HERO_IMAGE, ACE_SECTOR_150_PROJECT_NAME, ACE_SECTOR_150_SLUG } from "@/lib/ace-parkway-2-0-assets";
import { KARYAN_NH24_PROJECT_NAME, KARYAN_NH24_SLUG, KARYAN_RESIDENCES_NH24_HERO_IMAGE } from "@/lib/karyan-residences-nh24-assets";
import {
  IRISH_ETA_1_HERO_IMAGE,
  IRISH_ETA_1_PROJECT_NAME,
  IRISH_ETA_1_SLUG,
} from "@/lib/irish-eta-1-assets";
import {
  PRATEEK_SECTOR_150_HERO_IMAGE,
  PRATEEK_SECTOR_150_PROJECT_NAME,
  PRATEEK_SECTOR_150_SLUG,
} from "@/lib/prateek-sector-150-assets";
import {
  PERIGON_VASUNDHARA_HERO_IMAGE,
  PERIGON_VASUNDHARA_PROJECT_NAME,
  PERIGON_VASUNDHARA_SLUG,
} from "@/lib/perigon-vasundhara-assets";
// Hardcoded SG Nakshatra page is unused; admin properties_v3 serves the listing
// import {
//   SG_NAKSHATRA_HERO_IMAGE,
//   SG_NAKSHATRA_PROJECT_NAME,
//   SG_NAKSHATRA_RERA_ID,
//   SG_NAKSHATRA_SLUG,
// } from "@/lib/sg-nakshatra-assets";
import {
  GODREJ_DMIC_HERO_IMAGE,
  GODREJ_DMIC_PROJECT_NAME,
  GODREJ_DMIC_SLUG,
} from "@/lib/godrej-dmic-assets";
import {
  MODEL_TOWN_EXTENSION_GDA_PERMIT,
  MODEL_TOWN_EXTENSION_HERO_ALT,
  MODEL_TOWN_EXTENSION_HERO_IMAGE,
  MODEL_TOWN_EXTENSION_PROJECT_NAME,
  MODEL_TOWN_EXTENSION_SLUG,
} from "@/lib/model-town-extension-assets";
import {
  AVS_NH24_HERO_ALT,
  AVS_NH24_HERO_IMAGE,
  AVS_NH24_PROJECT_NAME,
  AVS_NH24_SLUG,
} from "@/lib/avs-nh24-assets";
import {
  PRESTIGE_SECTOR_150_HERO_ALT,
  PRESTIGE_SECTOR_150_HERO_IMAGE,
  PRESTIGE_SECTOR_150_PROJECT_NAME,
  PRESTIGE_SECTOR_150_SLUG,
} from "@/lib/prestige-sector-150-assets";
import {
  RAMYUG_SIDDHARTH_VIHAR_HERO_ALT,
  RAMYUG_SIDDHARTH_VIHAR_HERO_IMAGE,
  RAMYUG_SIDDHARTH_VIHAR_PROJECT_NAME,
  RAMYUG_SIDDHARTH_VIHAR_SLUG,
} from "@/lib/ramyug-siddharth-vihar-assets";
import {
  TT_INDIRAPURAM_BROCHURE_PDF,
  TT_INDIRAPURAM_LAYOUT_PDF,
  TT_INDIRAPURAM_DEVELOPER,
  TT_INDIRAPURAM_HERO_ALT,
  TT_INDIRAPURAM_HERO_IMAGE,
  TT_INDIRAPURAM_PROJECT_NAME,
  TT_INDIRAPURAM_SLUG,
} from "@/lib/tt-indirapuram-assets";

const FUSION_VASUNDHARA_FEATURED: Property & { locationSlug: string } = {
  id: "featured-fusion-vasundhara",
  slug: "fusion-vasundhara",
  projectName: "Fusion Vasundhara",
  developer: "Fusion Group",
  location: "Sector 7, Vasundhara, Ghaziabad",
  locationCategory: null,
  locationId: null,
  localityId: null,
  propertyType: "Apartment/Flats",
  reraId: "Details awaited",
  projectStatus: "New Launch",
  possessionDate: "",
  configuration: ["3 BHK", "4 BHK"],
  sizes: "Approx 1850 - 2570 sq ft",
  description:
    "Pre-launch premium apartments in Vasundhara, Ghaziabad with 3, 3.5 and 4 BHK formats.",
  heroImage: FUSION_VASUNDHARA_HERO_IMAGE,
  heroImageAlt: "Fusion Vasundhara Ghaziabad pre-launch project",
  brochureUrl: "",
  images: [FUSION_VASUNDHARA_HERO_IMAGE],
  amenities: [
    "Luxury clubhouse",
    "Landscaped greens",
    "Sports and wellness zones",
    "Security systems",
  ],
  priceMin: null,
  priceMax: null,
  priceUnit: "From Rs 8,945/sq ft*",
  seo: {
    title: "Fusion Vasundhara: 3, 3.5 & 4 BHK Pre-Launch Ghaziabad",
    description:
      "Fusion Vasundhara pre-launch in Sector 7. 3, 3.5 and 4 BHK from about Rs 8,945/sq ft. 3 BHK from about Rs 1.48 Cr.",
    keywords: "fusion vasundhara, ghaziabad, pre launch apartments",
    canonical: "/properties-in-ghaziabad/fusion-vasundhara",
  },
  featured: true,
  isPublished: true,
  createdAt: "2026-05-23T11:49:31.000Z",
  updatedAt: new Date(0).toISOString(),
  locationSlug: "ghaziabad",
};

const KARYAN_RESIDENCES_NH24_FEATURED: Property & { locationSlug: string } = {
  id: "featured-karyan-residences-nh24",
  slug: KARYAN_NH24_SLUG,
  projectName: KARYAN_NH24_PROJECT_NAME,
  developer: "Karyan Group",
  location: "NH-24, Ghaziabad",
  locationCategory: null,
  locationId: null,
  localityId: null,
  propertyType: "Apartment/Flats",
  reraId: "Pre-launch, details awaited",
  projectStatus: "New Launch",
  possessionDate: "",
  configuration: ["2 BHK", "2 BHK + Study", "3 BHK"],
  sizes: "1000 - 1400 sq ft",
  description:
    "Pre-launch 2, 2+Study and 3 BHK apartments on NH-24, Ghaziabad by Karyan Group. Mivan construction, 8.5 acres, 10 towers.",
  heroImage: KARYAN_RESIDENCES_NH24_HERO_IMAGE,
  heroImageAlt: "Karyan NH-24 Ghaziabad pre-launch residential project",
  brochureUrl: "",
  images: [KARYAN_RESIDENCES_NH24_HERO_IMAGE],
  amenities: [
    "Grand luxury clubhouse",
    "Swimming pool",
    "Gymnasium",
    "Landscaped greens",
    "Sports and recreation",
    "24x7 security",
  ],
  priceMin: null,
  priceMax: null,
  priceUnit: "From Rs 6,400/sq ft*",
  seo: {
    title: "Karyan NH-24 Ghaziabad: 2 & 3 BHK From Rs 6,400/sq ft",
    description:
      "Karyan pre-launch on NH-24. 2, 2+Study and 3 BHK from Rs 6,400/sq ft. EOI Rs 5 Lakh and 25x4 plan.",
    keywords: "karyan nh24 ghaziabad, karyan group ghaziabad, nh-24 pre launch, 2 bhk ghaziabad",
    canonical: `/properties-in-ghaziabad/${KARYAN_NH24_SLUG}`,
  },
  featured: false,
  isPublished: true,
  createdAt: "2026-07-08T21:26:32+05:30",
  updatedAt: new Date(0).toISOString(),
  locationSlug: "ghaziabad",
};

const ACE_PARKWAY_2_0_FEATURED: Property & { locationSlug: string } = {
  id: "featured-ace-parkway-2-0",
  slug: ACE_SECTOR_150_SLUG,
  projectName: ACE_SECTOR_150_PROJECT_NAME,
  developer: "ACE Group",
  location: "Sector 150, Noida",
  locationCategory: null,
  locationId: null,
  localityId: null,
  propertyType: "Apartment/Flats",
  reraId: "Registration in process",
  projectStatus: "New Launch",
  possessionDate: "",
  configuration: ["3 BHK", "4 BHK", "4.5 BHK"],
  sizes: "1900 - 4400 sq ft",
  description:
    "Pre-launch ultra-luxury 3, 4 and 4.5 BHK apartments in Sector 150, Noida by ACE Group. 15 acres, 11 towers, approx 790 units.",
  heroImage: ACE_PARKWAY_2_0_HERO_IMAGE,
  heroImageAlt: "Ace Sector 150 Noida pre-launch ultra-luxury project",
  brochureUrl: "",
  images: [ACE_PARKWAY_2_0_HERO_IMAGE],
  amenities: [
    "Grand clubhouse",
    "Expansive central green",
    "Swimming pool",
    "Gymnasium",
    "Sports and recreation",
    "24x7 security",
  ],
  priceMin: null,
  priceMax: null,
  priceUnit: "From Rs 16,995/sq ft*",
  seo: {
    title: "Ace Sector 150 Noida: Ultra-Luxury Pre-Launch From Rs 16,995",
    description:
      "ACE Group pre-launch in Sector 150. Ultra-luxury 3, 4 and 4.5 BHK from Rs 16,995/sq ft. EOI open.",
    keywords: "ace sector 150 noida, ace group pre launch, sector 150 noida, luxury apartments noida",
    canonical: `/properties-in-noida/${ACE_SECTOR_150_SLUG}`,
  },
  featured: false,
  isPublished: true,
  createdAt: "2026-07-08T21:26:32+05:30",
  updatedAt: new Date(0).toISOString(),
  locationSlug: "noida",
};

const IRISH_ETA_1_FEATURED: Property & { locationSlug: string } = {
  id: "featured-irish-eta-1",
  slug: IRISH_ETA_1_SLUG,
  projectName: IRISH_ETA_1_PROJECT_NAME,
  developer: "Irish Group",
  location: "Sector ETA-1, Greater Noida",
  locationCategory: null,
  locationId: null,
  localityId: null,
  propertyType: "Apartment/Flats",
  reraId: "Pre-launch, details awaited",
  projectStatus: "New Launch",
  possessionDate: "",
  configuration: ["3 BHK", "3 BHK + Study", "4 BHK"],
  sizes: "1450 - 2450 sq ft",
  description:
    "Pre-launch 3 and 4 BHK apartments in Sector ETA-1, Greater Noida by Irish Group. 4 towers, 60,000 sq ft club.",
  heroImage: IRISH_ETA_1_HERO_IMAGE,
  heroImageAlt: "Irish ETA-1 Greater Noida pre-launch residential project",
  brochureUrl: "",
  images: [IRISH_ETA_1_HERO_IMAGE],
  amenities: [
    "60,000 sq ft clubhouse",
    "12 ft flat ceilings",
    "8 ft wide balconies",
    "Double-height AC lobby",
  ],
  priceMin: null,
  priceMax: null,
  priceUnit: "From Rs 8,500/sq ft*",
  seo: {
    title: "Irish ETA-1 Greater Noida: 3 & 4 BHK From Rs 8,500",
    description:
      "Irish Group pre-launch in Sector ETA-1. 3 and 4 BHK from Rs 8,500/sq ft + GST. EOI 25% plan.",
    keywords:
      "irish eta 1 greater noida, irish group pre launch, eta 1 apartments, 3 bhk greater noida pre launch",
    canonical: `/properties-in-greater-noida/${IRISH_ETA_1_SLUG}`,
  },
  featured: true,
  isPublished: true,
  createdAt: "2026-07-17T00:54:42+05:30",
  updatedAt: new Date(0).toISOString(),
  locationSlug: "greater-noida",
};

const PRATEEK_SECTOR_150_FEATURED: Property & { locationSlug: string } = {
  id: "featured-prateek-sector-150",
  slug: PRATEEK_SECTOR_150_SLUG,
  projectName: PRATEEK_SECTOR_150_PROJECT_NAME,
  developer: "Prateek Group",
  location: "Sector 150, Noida",
  locationCategory: null,
  locationId: null,
  localityId: null,
  propertyType: "Apartment/Flats",
  reraId: "Pre-launch, details awaited",
  projectStatus: "New Launch",
  possessionDate: "",
  configuration: ["3 BHK", "4 BHK"],
  sizes: "To be revealed after launch",
  description:
    "Prateek Group pre-launch in Sector 150, Noida. Art Deco 2.0 high-rise. 3 and 4 BHK + servant. Official name and RERA awaited.",
  heroImage: PRATEEK_SECTOR_150_HERO_IMAGE,
  heroImageAlt:
    "Prateek Group Art Deco ultra-luxury high-rise residences in Sector 150, Noida, with Yamuna River views and Art Deco-inspired architecture",
  brochureUrl: "",
  images: [PRATEEK_SECTOR_150_HERO_IMAGE],
  amenities: [
    "Art Deco arrival lobby",
    "Private party decks",
    "Yamuna-facing planning",
    "Sports-city belt access",
  ],
  priceMin: null,
  priceMax: null,
  priceUnit: "From Rs 16,500/sq ft*",
  seo: {
    title: "Prateek Sector 150: Art Deco Pre-Launch From Rs 16,500",
    description:
      "Prateek Group pre-launch in Sector 150. 3 and 4 BHK + servant from Rs 16,500/sq ft. EOI Rs 10 Lakh.",
    keywords:
      "prateek sector 150 noida, prateek group pre launch, sector 150 noida, art deco apartments noida",
    canonical: `/properties-in-noida/${PRATEEK_SECTOR_150_SLUG}`,
  },
  featured: true,
  isPublished: true,
  createdAt: "2026-09-03T22:32:54+05:30",
  updatedAt: new Date(0).toISOString(),
  locationSlug: "noida",
};

const PERIGON_VASUNDHARA_FEATURED: Property & { locationSlug: string } = {
  id: "featured-perigon-vasundhara",
  slug: PERIGON_VASUNDHARA_SLUG,
  projectName: PERIGON_VASUNDHARA_PROJECT_NAME,
  developer: "Perigon Group",
  location: "Sector 4, Vasundhara, Ghaziabad",
  locationCategory: null,
  locationId: null,
  localityId: null,
  propertyType: "Apartment/Flats",
  reraId: "Pre-launch, details awaited",
  projectStatus: "New Launch",
  possessionDate: "",
  configuration: ["3 BHK", "4 BHK"],
  sizes: "To be revealed after launch",
  description:
    "Perigon Vasundhara pre-launch in Sector 4, Ghaziabad. 3 and 4 BHK high-rise. Official name and RERA awaited.",
  heroImage: PERIGON_VASUNDHARA_HERO_IMAGE,
  heroImageAlt:
    "Ultra-luxury 3 & 4 BHK high-rise residences at Vasundhara, Ghaziabad, with Sky Infinity Pool and Grand Clubhouse",
  brochureUrl: "",
  images: [PERIGON_VASUNDHARA_HERO_IMAGE],
  amenities: [
    "Grand clubhouse",
    "Sky infinity pool",
    "Heated pool",
    "Mivan construction",
  ],
  priceMin: null,
  priceMax: null,
  priceUnit: "From Rs 8,999/sq ft*",
  seo: {
    title: "Perigon Vasundhara: 3 & 4 BHK From Rs 8,999/sq ft",
    description:
      "Pre-launch 3 and 4 BHK in Sector 4, Vasundhara from Rs 8,999/sq ft. EOI open.",
    keywords:
      "perigon vasundhara, perigon vasundhara ghaziabad, sector 4 vasundhara pre launch, 3 bhk vasundhara",
    canonical: `/properties-in-ghaziabad/${PERIGON_VASUNDHARA_SLUG}`,
  },
  featured: true,
  isPublished: true,
  createdAt: "2026-09-13T17:26:24+05:30",
  updatedAt: new Date(0).toISOString(),
  locationSlug: "ghaziabad",
};

// Hardcoded SG Nakshatra page is unused; admin properties_v3 serves the listing
// const SG_NAKSHATRA_FEATURED: Property & { locationSlug: string } = {
//   id: "featured-sg-nakshatra",
//   slug: SG_NAKSHATRA_SLUG,
//   projectName: SG_NAKSHATRA_PROJECT_NAME,
//   developer: "SG Group",
//   location: "Siddharth Vihar, NH-24, Ghaziabad",
//   locationCategory: null,
//   locationId: null,
//   localityId: null,
//   propertyType: "Apartment/Flats",
//   reraId: SG_NAKSHATRA_RERA_ID,
//   projectStatus: "New Launch",
//   possessionDate: "",
//   configuration: ["3 BHK", "4 BHK"],
//   sizes: "2225 - 3200 sq ft",
//   description:
//     "SG Nakshatra by SG Group in Siddharth Vihar, NH-24, Ghaziabad. 3 and 4 BHK high-rise. EOI open.",
//   heroImage: SG_NAKSHATRA_HERO_IMAGE,
//   heroImageAlt:
//     "SG Nakshatra high-rise, podium-based residences in Siddharth Vihar, NH-24, Ghaziabad, by SG Group",
//   brochureUrl: "",
//   images: [SG_NAKSHATRA_HERO_IMAGE],
//   amenities: [
//     "Triple-height lobby",
//     "Podium amenities",
//     "Four lifts per floor",
//     "11 ft ceilings",
//   ],
//   priceMin: null,
//   priceMax: null,
//   priceUnit: "From Rs 8,899/sq ft*",
//   seo: {
//     title: "SG Nakshatra Siddharth Vihar - 3 & 4 BHK",
//     description:
//       "SG Nakshatra by SG Group on NH-24, Ghaziabad. 3 and 4 BHK from Rs 8,899/sq ft. EOI Rs 12 Lakh.",
//     keywords:
//       "sg nakshatra, sg nakshatra siddharth vihar, sg group ghaziabad, nh-24, 3 bhk siddharth vihar",
//     canonical: `/properties-in-ghaziabad/${SG_NAKSHATRA_SLUG}`,
//   },
//   featured: true,
//   isPublished: true,
//   createdAt: new Date(0).toISOString(),
//   updatedAt: new Date(0).toISOString(),
//   locationSlug: "ghaziabad",
// };

const GODREJ_DMIC_FEATURED: Property & { locationSlug: string } = {
  id: "featured-godrej-dmic-greater-noida-gbc",
  slug: GODREJ_DMIC_SLUG,
  projectName: GODREJ_DMIC_PROJECT_NAME,
  developer: "Godrej Properties",
  location: "DMIC Greater Noida",
  locationCategory: null,
  locationId: null,
  localityId: null,
  propertyType: "Apartment/Flats",
  reraId: "Pre-RERA, details awaited",
  projectStatus: "New Launch",
  possessionDate: "",
  configuration: ["1 BHK", "2 BHK", "3 BHK"],
  sizes: "985 - 2500 sq ft",
  description:
    "Godrej Global Business City. Pre-launch in DMIC Greater Noida. 1, 2 and 3 BHK. EOI open.",
  heroImage: GODREJ_DMIC_HERO_IMAGE,
  heroImageAlt:
    "Godrej Global Business City in DMIC Greater Noida: premium residential apartments by Godrej Properties",
  brochureUrl: "",
  images: [GODREJ_DMIC_HERO_IMAGE],
  amenities: [
    "750-acre integrated township",
    "Industrial and R&D ecosystem",
    "Eastern Peripheral Expressway access",
    "Delhi-Howrah rail adjacency",
  ],
  priceMin: null,
  priceMax: null,
  priceUnit: "From Rs 1.35 Cr*",
  seo: {
    title: "Godrej Global Business City: Pre-Launch From Rs 1.35 Cr",
    description:
      "Godrej pre-launch in DMIC Greater Noida. 1, 2 and 3 BHK from Rs 1.35 Cr. EOI registration open.",
    keywords:
      "godrej dmic greater noida, godrej global business city, godrej properties greater noida pre launch, 1 bhk greater noida",
    canonical: `/properties-in-greater-noida/${GODREJ_DMIC_SLUG}`,
  },
  featured: true,
  isPublished: true,
  createdAt: "2026-09-22T19:28:31+05:30",
  updatedAt: new Date(0).toISOString(),
  locationSlug: "greater-noida",
};

const TT_INDIRAPURAM_FEATURED: Property & { locationSlug: string } = {
  id: "featured-t-and-t-indirapuram-ghaziabad",
  slug: TT_INDIRAPURAM_SLUG,
  projectName: TT_INDIRAPURAM_PROJECT_NAME,
  developer: TT_INDIRAPURAM_DEVELOPER,
  location: "Indirapuram, Ghaziabad, Uttar Pradesh",
  locationCategory: null,
  locationId: null,
  localityId: null,
  propertyType: "Apartment/Flats",
  reraId: "Awaited (Pre-Launch)",
  projectStatus: "New Launch",
  possessionDate: "To Be Announced",
  configuration: ["3 BHK"],
  sizes: "2,040 to 2,415 sq ft as marketed",
  description:
    "T&T Group pre-launch Phase 2 in Indirapuram, Ghaziabad. 3 BHK high-rise apartments. Starting Rs. 1.94 Cr. Pre-launch BSP Rs. 9,499 per sq ft. RERA awaited.",
  heroImage: TT_INDIRAPURAM_HERO_IMAGE,
  heroImageAlt: TT_INDIRAPURAM_HERO_ALT,
  brochureUrl: TT_INDIRAPURAM_BROCHURE_PDF,
  floorPlanUrl: TT_INDIRAPURAM_LAYOUT_PDF || null,
  images: [TT_INDIRAPURAM_HERO_IMAGE],
  amenities: [
    "Biophilic, nature-led design",
    "Swimming pool with landscaped deck",
    "Clubhouse built in Phase 1",
    "Large central park",
  ],
  priceMin: null,
  priceMax: null,
  priceUnit: "From Rs 1.94 Cr*",
  seo: {
    title: "T&T Indirapuram Pre-Launch: 3 BHK From Rs 1.94 Cr",
    description:
      "See T&T Indirapuram Phase 2 before public launch. 3 BHK from Rs 1.94 Cr. Pre-launch BSP Rs 9,499/sq ft.",
    keywords:
      "t&t indirapuram, t&t group ghaziabad, 3 bhk indirapuram, indirapuram ghaziabad pre launch",
    canonical: `/properties-in-ghaziabad/${TT_INDIRAPURAM_SLUG}`,
  },
  featured: false,
  isPublished: true,
  createdAt: "2026-12-22T18:39:00+05:30",
  updatedAt: new Date(0).toISOString(),
  locationSlug: "ghaziabad",
};

const RAMYUG_SIDDHARTH_VIHAR_FEATURED: Property & { locationSlug: string } = {
  id: "featured-ramyug-siddharth-vihar-ghaziabad",
  slug: RAMYUG_SIDDHARTH_VIHAR_SLUG,
  projectName: RAMYUG_SIDDHARTH_VIHAR_PROJECT_NAME,
  developer: "Ramyug Builders",
  location: "Siddharth Vihar, Ghaziabad",
  locationCategory: null,
  locationId: null,
  localityId: null,
  propertyType: "Apartment/Flats",
  reraId: "Pre-launch, details awaited",
  projectStatus: "New Launch",
  possessionDate: "",
  configuration: ["2 BHK", "3 BHK"],
  sizes: "To be confirmed after RERA",
  description:
    "Ramyug Builders pre-launch in Siddharth Vihar, Ghaziabad. 2 and 3 BHK across three G+28 towers on about 3.58 acres. RERA awaited.",
  heroImage: RAMYUG_SIDDHARTH_VIHAR_HERO_IMAGE,
  heroImageAlt: RAMYUG_SIDDHARTH_VIHAR_HERO_ALT,
  brochureUrl: "",
  images: [RAMYUG_SIDDHARTH_VIHAR_HERO_IMAGE],
  amenities: [
    "Triple basement parking",
    "High-rise towers",
    "Planned club facilities",
    "Landscaped open areas",
  ],
  priceMin: null,
  priceMax: null,
  priceUnit: "From Rs 7,999/sq ft*",
  seo: {
    title: "Ramyug Siddharth Vihar: 2 & 3 BHK From Rs 7,999/sq ft",
    description:
      "EOI is open on Ramyug Siddharth Vihar. Pre-launch 2 and 3 BHK from Rs 7,999/sq ft. EOI from Rs 7 Lakh.",
    keywords:
      "ramyug siddharth vihar, ramyug builders ghaziabad, 2 bhk siddharth vihar, 3 bhk siddharth vihar pre launch",
    canonical: `/properties-in-ghaziabad/${RAMYUG_SIDDHARTH_VIHAR_SLUG}`,
  },
  featured: true,
  isPublished: true,
  createdAt: "2026-12-04T16:55:00+05:30",
  updatedAt: new Date(0).toISOString(),
  locationSlug: "ghaziabad",
};

const PRESTIGE_SECTOR_150_FEATURED: Property & { locationSlug: string } = {
  id: "featured-prestige-sector-150-noida",
  slug: PRESTIGE_SECTOR_150_SLUG,
  projectName: PRESTIGE_SECTOR_150_PROJECT_NAME,
  developer: "Prestige Group",
  location: "Sector 150, Noida",
  locationCategory: null,
  locationId: null,
  localityId: null,
  propertyType: "Apartment/Flats",
  reraId: "Pre-launch, details awaited",
  projectStatus: "New Launch",
  possessionDate: "",
  configuration: ["2 BHK", "3 BHK", "4 BHK"],
  sizes: "1300 - 3250 sq ft",
  description:
    "Prestige Group pre-launch in Sector 150, Noida. 2, 3 and 4 BHK. Official name and RERA awaited.",
  heroImage: PRESTIGE_SECTOR_150_HERO_IMAGE,
  heroImageAlt: PRESTIGE_SECTOR_150_HERO_ALT,
  brochureUrl: "",
  images: [PRESTIGE_SECTOR_150_HERO_IMAGE],
  amenities: [
    "Six-court tennis centre",
    "Clubhouse",
    "Swimming pool",
    "Landscaped gardens",
  ],
  priceMin: null,
  priceMax: null,
  priceUnit: "From Rs 18,500/sq ft*",
  seo: {
    title: "Prestige Sector 150 Noida: Pre-Launch 2, 3 & 4 BHK",
    description:
      "Prestige Group pre-launch on Noida Expressway. 2, 3 and 4 BHK in Sector 150. Expected Rs 18,500/sq ft.",
    keywords:
      "prestige sector 150 noida, prestige group noida, prestige bougainvillea gardens, sector 150 pre launch",
    canonical: `/properties-in-noida/${PRESTIGE_SECTOR_150_SLUG}`,
  },
  featured: true,
  isPublished: true,
  createdAt: "2026-11-17T19:02:37+05:30",
  updatedAt: new Date(0).toISOString(),
  locationSlug: "noida",
};

const AVS_NH24_FEATURED: Property & { locationSlug: string } = {
  id: "featured-avs-nh24-ghaziabad",
  slug: AVS_NH24_SLUG,
  projectName: AVS_NH24_PROJECT_NAME,
  developer: "AVS Group",
  location: "Crossing Republik, NH-24, Ghaziabad",
  locationCategory: null,
  locationId: null,
  localityId: null,
  propertyType: "Apartment/Flats",
  reraId: "Pre-launch, details awaited",
  projectStatus: "New Launch",
  possessionDate: "",
  configuration: ["3 BHK", "4 BHK"],
  sizes: "1200 - 2500 sq ft",
  description:
    "First residential project on NH-24, Ghaziabad. 3 and 4 BHK.",
  heroImage: AVS_NH24_HERO_IMAGE,
  heroImageAlt: AVS_NH24_HERO_ALT,
  brochureUrl: "",
  images: [AVS_NH24_HERO_IMAGE],
  amenities: [
    "Mivan construction",
    "Podium towers",
    "Clubhouse and pool",
    "Open green",
  ],
  priceMin: null,
  priceMax: null,
  priceUnit: "From Rs 5,999/sq ft*",
  seo: {
    title: "AVS NH-24 Ghaziabad: 3 & 4 BHK From Rs 5,999/sq ft",
    description:
      "Pre-launch 3 and 4 BHK on NH-24, Ghaziabad from Rs 5,999/sq ft. EOI from Rs 5 Lakh.",
    keywords:
      "avs crossing republik, avs crossing republik ghaziabad, avs india infra pre launch, 3 bhk nh-24 ghaziabad",
    canonical: `/properties-in-ghaziabad/${AVS_NH24_SLUG}`,
  },
  featured: true,
  isPublished: true,
  createdAt: "2026-10-20T19:11:58+05:30",
  updatedAt: new Date(0).toISOString(),
  locationSlug: "ghaziabad",
};

const MODEL_TOWN_EXTENSION_FEATURED: Property & { locationSlug: string } = {
  id: "featured-model-town-extension-ghaziabad",
  slug: MODEL_TOWN_EXTENSION_SLUG,
  projectName: MODEL_TOWN_EXTENSION_PROJECT_NAME,
  developer: "Radhabrij Realty",
  location: "Near Choudhary More, GT Road, Ghaziabad",
  locationCategory: null,
  locationId: null,
  localityId: null,
  propertyType: "Plots/Lands",
  reraId: MODEL_TOWN_EXTENSION_GDA_PERMIT,
  projectStatus: "New Launch",
  possessionDate: "Within 90 days of booking",
  configuration: null,
  sizes: "109 - 360 sq yd",
  description:
    "Model Town Extension by Radhabrij Realty near Choudhary More, GT Road, Ghaziabad. GDA-approved gated residential plots from 109 to 360 sq yd.",
  heroImage: MODEL_TOWN_EXTENSION_HERO_IMAGE,
  heroImageAlt: MODEL_TOWN_EXTENSION_HERO_ALT,
  brochureUrl: "",
  images: [MODEL_TOWN_EXTENSION_HERO_IMAGE],
  amenities: [
    "Gated compound",
    "30 ft black-top roads",
    "4 landscaped parks",
    "24x7 security",
  ],
  priceMin: null,
  priceMax: null,
  priceUnit: "From Rs 1.36 Cr*",
  seo: {
    title: "Model Town Extension Ghaziabad - GDA Plots on GT Road",
    description:
      "GDA-approved gated plots near Choudhary More, GT Road, Ghaziabad. 109 to 360 sq yd. From Rs 1.36 Cr. Registry within 90 days.",
    keywords:
      "model town extension ghaziabad, radhabrij realty plots, gda plots gt road, choudhary more plots",
    canonical: `/properties-in-ghaziabad/${MODEL_TOWN_EXTENSION_SLUG}`,
  },
  featured: true,
  isPublished: true,
  createdAt: "2026-10-05T21:13:51+05:30",
  updatedAt: new Date(0).toISOString(),
  locationSlug: "ghaziabad",
};

/** Static property pages with dedicated routes (not only in properties_v2). Latest first. */
export const FEATURED_STATIC_PROPERTY_PAGES: (Property & { locationSlug: string })[] = [
  TT_INDIRAPURAM_FEATURED,
  RAMYUG_SIDDHARTH_VIHAR_FEATURED,
  PRESTIGE_SECTOR_150_FEATURED,
  AVS_NH24_FEATURED,
  MODEL_TOWN_EXTENSION_FEATURED,
  GODREJ_DMIC_FEATURED,
  // SG_NAKSHATRA_FEATURED,
  PERIGON_VASUNDHARA_FEATURED,
  PRATEEK_SECTOR_150_FEATURED,
  IRISH_ETA_1_FEATURED,
  ACE_PARKWAY_2_0_FEATURED,
  KARYAN_RESIDENCES_NH24_FEATURED,
  FUSION_VASUNDHARA_FEATURED,
];

export function getFeaturedStaticPropertiesForLocation(locationSlug: string): (Property & { locationSlug: string })[] {
  return FEATURED_STATIC_PROPERTY_PAGES.filter((p) => p.locationSlug === locationSlug);
}

export function getFeaturedStaticPropertySitemapPaths(): { url: string; lastModified: Date }[] {
  return FEATURED_STATIC_PROPERTY_PAGES.map((property) => ({
    url: `/properties-in-${property.locationSlug}/${property.slug}`,
    lastModified: new Date(property.updatedAt ?? property.createdAt ?? Date.now()),
  }));
}

/** Dedicated hardcoded property pages (not in properties_v3). */
export function getFeaturedStaticPropertyPageCount(): number {
  return FEATURED_STATIC_PROPERTY_PAGES.length;
}

export function getPublishedFeaturedStaticPropertyPageCount(): number {
  return FEATURED_STATIC_PROPERTY_PAGES.filter((p) => p.isPublished).length;
}

/** Slugs on the dedicated pre-launch catalog (latest first, oldest last). */
export const PRE_LAUNCH_PROPERTY_SLUGS = [
  TT_INDIRAPURAM_SLUG,
  RAMYUG_SIDDHARTH_VIHAR_SLUG,
  PRESTIGE_SECTOR_150_SLUG,
  AVS_NH24_SLUG,
  GODREJ_DMIC_SLUG,
  // Moved to Launch in admin — do not keep on the hardcoded pre-launch catalog
  // SG_NAKSHATRA_SLUG,
  PERIGON_VASUNDHARA_SLUG,
  PRATEEK_SECTOR_150_SLUG,
  IRISH_ETA_1_SLUG,
  ACE_SECTOR_150_SLUG,
  KARYAN_NH24_SLUG,
  "fusion-vasundhara",
] as const;

export function isPreLaunchPropertySlug(slug: string): boolean {
  return (PRE_LAUNCH_PROPERTY_SLUGS as readonly string[]).includes(slug);
}

export function getPublishedPreLaunchStaticProperties(): (Property & { locationSlug: string })[] {
  const bySlug = new Map(
    FEATURED_STATIC_PROPERTY_PAGES.filter(
      (property) => property.isPublished && isPreLaunchPropertySlug(property.slug)
    ).map((property) => [property.slug, property])
  );

  return PRE_LAUNCH_PROPERTY_SLUGS.map((slug) => bySlug.get(slug)).filter(
    (property): property is Property & { locationSlug: string } => Boolean(property)
  );
}

export function getPreLaunchStaticSlugs(): Set<string> {
  return new Set(PRE_LAUNCH_PROPERTY_SLUGS);
}

