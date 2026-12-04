import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Car,
  GraduationCap,
  HeartPulse,
  Home,
  Lock,
  MapPin,
  Route,
  Shield,
  ShoppingBag,
  Sparkles,
  Train,
  Trees,
  Zap,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PropertyScrollFootnote, PropertyScrollSubtext } from "@/components/property-scroll-footnote";
import { FloorPlanPreview } from "@/components/property-public/floor-plan-preview";
import { BreadcrumbSchema } from "@/lib/structured-data";
import {
  RAMYUG_SIDDHARTH_VIHAR_DEVELOPER,
  RAMYUG_SIDDHARTH_VIHAR_PROJECT_NAME,
  RAMYUG_SIDDHARTH_VIHAR_SLUG,
} from "@/lib/ramyug-siddharth-vihar-assets";
import { RamyugSiddharthViharHero } from "./ramyug-siddharth-vihar-hero";
import { RamyugSiddharthViharFooterCta } from "./ramyug-siddharth-vihar-footer-cta";
import {
  RamyugSiddharthViharMapEmbed,
  RamyugSiddharthViharStickySidebar,
} from "./ramyug-siddharth-vihar-sticky-sidebar";

const PROJECT_NAME = RAMYUG_SIDDHARTH_VIHAR_PROJECT_NAME;

const SNAPSHOT = [
  "About 3.58 acres in Siddharth Vihar, Ghaziabad, as marketed",
  "2 and 3 BHK apartments across 3 towers of G+28 floors",
  "Three basement levels for parking, as marketed",
  "Official name and RERA registration are awaited",
];

const RAMYUG_FACTS = [
  "Ramyug Group was established in 2020 and is headquartered in Noida.",
  "Ramyug Buildcon Private Limited is an active company registered with the MCA (CIN U74999UP2020PTC125217).",
  "The group cites presence across Noida, Delhi NCR, Ghaziabad, Faridabad, and Uttarakhand.",
  "Ramyug Buildcon was associated with the AVS Orchard residential delivery in Sector 77, Noida, covering about 3 lakh sq ft on 6.5 acres.",
];

const AMENITIES: { label: string; icon: LucideIcon }[] = [
  { label: "Triple basement parking", icon: Car },
  { label: "High-rise towers (G+28)", icon: Building2 },
  { label: "Planned club facilities", icon: Sparkles },
  { label: "Landscaped open areas", icon: Trees },
  { label: "Controlled entry", icon: Shield },
  { label: "Daily convenience nearby", icon: ShoppingBag },
];

const NEARBY: { title: string; note: string; icon: LucideIcon; places: string[] }[] = [
  {
    title: "Schools",
    note: "In and around the locality",
    icon: GraduationCap,
    places: [
      "DPS Siddharth Vihar",
      "St. Andrews World School, Siddharth Vihar",
      "Gaurs International School",
    ],
  },
  {
    title: "Hospitals",
    note: "Short drive from the locality",
    icon: HeartPulse,
    places: [
      "Astha Hospital",
      "Santosh Medical College & Hospital",
      "Yashoda Hospital & Research Centre",
    ],
  },
  {
    title: "Shopping",
    note: "Nearby retail destinations",
    icon: ShoppingBag,
    places: ["Shipra Mall / North India Mall", "Opulent Mall", "Indirapuram Habitat Centre"],
  },
];

const LOCATION_ADVANTAGE: { label: string; text: string; icon: LucideIcon }[] = [
  {
    label: "Delhi–Meerut Expressway",
    text: "On the corridor",
    icon: Route,
  },
  {
    label: "Noida Sector 62",
    text: "About 5–10 minutes",
    icon: MapPin,
  },
  {
    label: "Indirapuram",
    text: "About 5–10 minutes",
    icon: Home,
  },
  {
    label: "Shaheed Sthal Metro",
    text: "About 4–5 km / 10 minutes",
    icon: Train,
  },
  {
    label: "Ghaziabad RRTS",
    text: "About 5 km",
    icon: Zap,
  },
  {
    label: "Ghaziabad Junction",
    text: "About 3–4.5 km",
    icon: Train,
  },
];

const NCR_LINKS = [
  { href: "/properties-in-ghaziabad", title: "Ghaziabad", sub: "Siddharth Vihar and NH-24" },
  { href: "/properties-in-noida", title: "Noida", sub: "Expressway and Sector 150" },
  { href: "/properties-in-greater-noida", title: "Greater Noida", sub: "West and new sectors" },
  { href: "/pre-launch-properties", title: "Pre-Launch", sub: "EOI-stage projects only" },
];

function ConcealedFloorPlanCard({ label, variant }: { label: string; variant: number }) {
  return (
    <li className="relative isolate min-h-[8.5rem] overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-sm sm:min-h-[9.5rem]">
      <div className="absolute inset-0" aria-hidden>
        <FloorPlanPreview variant={variant} />
      </div>
      <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden>
        <div className="absolute inset-0 bg-[#1a1814]/15 backdrop-blur-[12px] backdrop-saturate-150 sm:backdrop-blur-[16px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-[#2B3035]/25" />
      </div>
      <div className="relative z-10 flex h-full min-h-[8.5rem] flex-col items-center justify-center gap-1.5 px-4 py-4 text-center sm:min-h-[9.5rem]">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/15 text-[#CBB27A] shadow-lg backdrop-blur-sm sm:h-10 sm:w-10">
          <Lock className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.25} aria-hidden />
        </span>
        <p
          className="text-xs font-bold tracking-wider text-gray-500"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          {label}
        </p>
        <p
          className="text-sm font-semibold leading-snug text-black sm:text-base"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          Size and floor plans after RERA
        </p>
      </div>
    </li>
  );
}

function SectionHeading({
  icon: Icon,
  title,
  subtitle,
  id,
}: {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  id?: string;
}) {
  return (
    <div className="mb-8 w-full text-left">
      <div className="mb-4 flex items-center gap-3 sm:mb-6 sm:gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#CBB27A]/10 sm:h-12 sm:w-12">
          <Icon className="h-5 w-5 text-[#CBB27A] sm:h-6 sm:w-6" aria-hidden />
        </div>
        {id ? (
          <h2
            id={id}
            className="text-xl font-bold leading-tight text-gray-900 sm:text-2xl md:text-3xl lg:text-4xl"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            {title}
          </h2>
        ) : (
          <h2
            className="text-xl font-bold leading-tight text-gray-900 sm:text-2xl md:text-3xl lg:text-4xl"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            {title}
          </h2>
        )}
      </div>
      <div className="mb-6 h-1 w-16 bg-[#CBB27A] sm:mb-8 sm:w-20" />
      {subtitle ? <PropertyScrollSubtext>{subtitle}</PropertyScrollSubtext> : null}
    </div>
  );
}

export function RamyugSiddharthViharPage() {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.celesteabode.com";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: PROJECT_NAME,
    description:
      "Ramyug Builders pre-launch 2 and 3 BHK apartments in Siddharth Vihar, Ghaziabad. About 3.58 acres, three G+28 towers. RERA awaited.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Siddharth Vihar, Ghaziabad",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    developer: { "@type": "Organization", name: RAMYUG_SIDDHARTH_VIHAR_DEVELOPER },
    numberOfBedrooms: ["2", "3"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: site },
          { name: "Properties in Ghaziabad", url: `${site}/properties-in-ghaziabad` },
          {
            name: PROJECT_NAME,
            url: `${site}/properties-in-ghaziabad/${RAMYUG_SIDDHARTH_VIHAR_SLUG}`,
          },
        ]}
      />

      <div className="min-h-screen bg-white text-gray-900 antialiased">
        <Header />

        <main className="pb-8 pt-0">
          <RamyugSiddharthViharHero />

          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:px-12 md:py-16">
            <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_288px] lg:items-start lg:gap-x-6 xl:gap-x-8">
              <div className="min-w-0 w-full">
                <section className="mb-12 w-full min-w-0 sm:mb-16 md:mb-24" aria-labelledby="snapshot-h2">
                  <SectionHeading id="snapshot-h2" icon={Home} title="Project Snapshot" />
                  <ul className="grid w-full min-w-0 gap-3 sm:grid-cols-2" role="list">
                    {SNAPSHOT.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 rounded-xl border border-gray-200 bg-white px-4 py-4 text-left text-sm font-semibold leading-snug text-gray-900 shadow-sm"
                        style={{ fontFamily: "Poppins, sans-serif" }}
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#CBB27A]" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 grid w-full gap-3 sm:grid-cols-2" role="list">
                    <ConcealedFloorPlanCard label="2 BHK" variant={0} />
                    <ConcealedFloorPlanCard label="3 BHK" variant={1} />
                  </div>
                  <PropertyScrollFootnote>
                    Pre-launch from ₹7,999/sq ft as marketed. GST at 5% and possession charges are extra. RERA awaited.
                  </PropertyScrollFootnote>
                </section>

                <section className="mb-12 sm:mb-16 md:mb-24" aria-labelledby="eoi-h2">
                  <SectionHeading
                    id="eoi-h2"
                    icon={Zap}
                    title="EOI & Pre-Launch Benefits"
                    subtitle="Register interest before public booking opens. Full unit sizes and floor plans follow after RERA."
                  />
                  <ul className="grid w-full gap-4 sm:grid-cols-2" role="list">
                    <li className="rounded-2xl border border-[#CBB27A]/30 bg-[#CBB27A]/5 px-5 py-5 text-sm font-semibold leading-relaxed text-gray-900">
                      Pre-launch BSP <span className="text-[#8a7340]">₹7,999/sq ft*</span>
                      <span className="mt-1 block text-xs font-medium text-gray-600">
                        Expected launch note ₹9,500/sq ft*, as marketed
                      </span>
                    </li>
                    <li className="rounded-2xl border border-gray-200 bg-white px-5 py-5 text-sm font-semibold leading-relaxed text-gray-900 shadow-sm">
                      Limited EOI window for the first{" "}
                      <span className="text-[#8a7340]">100</span> interested buyers, as marketed
                    </li>
                    <li className="rounded-2xl border border-gray-200 bg-white px-5 py-5 text-sm font-semibold leading-relaxed text-gray-900 shadow-sm">
                      2 BHK EOI <span className="text-[#8a7340]">₹7 Lakh*</span>
                    </li>
                    <li className="rounded-2xl border border-gray-200 bg-white px-5 py-5 text-sm font-semibold leading-relaxed text-gray-900 shadow-sm">
                      3 BHK EOI <span className="text-[#8a7340]">₹10 Lakh*</span>
                    </li>
                  </ul>
                </section>

                <div className="mb-10 scroll-mt-[var(--site-header-total,6rem)] lg:hidden">
                  <RamyugSiddharthViharStickySidebar idPrefix="mob-bro" part="brochure" />
                </div>

                <section className="mb-12 sm:mb-16 md:mb-24" aria-labelledby="why-ramyug-h2">
                  <SectionHeading
                    id="why-ramyug-h2"
                    icon={Building2}
                    title="Why Choose Ramyug Builders"
                    subtitle="A Noida-based group with residential delivery experience and a growing NCR footprint."
                  />
                  <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2" role="list">
                    {RAMYUG_FACTS.map((line) => (
                      <li
                        key={line}
                        className="rounded-2xl border border-gray-200 bg-gray-50/80 px-5 py-4 text-left text-sm font-semibold leading-relaxed text-gray-900 sm:text-base"
                        style={{ fontFamily: "Poppins, sans-serif" }}
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                </section>

                <div className="mb-10 scroll-mt-[var(--site-header-total,6rem)] lg:hidden">
                  <RamyugSiddharthViharStickySidebar idPrefix="mob-call" part="callback" />
                </div>

                <section className="mb-12 sm:mb-16 md:mb-24" aria-labelledby="amenities-h2">
                  <SectionHeading
                    id="amenities-h2"
                    icon={Sparkles}
                    title="Key Amenities"
                    subtitle="High-level notes from the current brief. The full amenity list will be confirmed after RERA."
                  />
                  <div className="grid w-full grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
                    {AMENITIES.map(({ label, icon: AmIcon }) => (
                      <div
                        key={label}
                        className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-md transition hover:-translate-y-1 hover:border-[#CBB27A]/30 hover:shadow-xl sm:p-6"
                      >
                        <div className="flex flex-col items-center space-y-3 text-center sm:space-y-4">
                          <div className="mb-1 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#CBB27A]/10 bg-gradient-to-br from-[#CBB27A]/10 via-[#CBB27A]/5 to-[#CBB27A]/10 shadow-sm transition group-hover:border-[#CBB27A]/20 sm:h-20 sm:w-20">
                            <AmIcon className="h-8 w-8 text-[#CBB27A] sm:h-9 sm:w-9" strokeWidth={2} aria-hidden />
                          </div>
                          <p
                            className="min-h-[2.5em] text-xs font-semibold leading-tight text-gray-900 sm:text-sm md:text-base"
                            style={{ fontFamily: "Poppins, sans-serif" }}
                          >
                            {label}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mb-12 sm:mb-16 md:mb-24" aria-labelledby="location-advantage-h2">
                  <SectionHeading id="location-advantage-h2" icon={MapPin} title="Location Advantage" />
                  <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3" role="list">
                    {LOCATION_ADVANTAGE.map(({ label, text, icon: RowIcon }) => (
                      <li
                        key={label}
                        className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-[#CBB27A]/30 hover:shadow-md sm:p-5"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#CBB27A]/15 bg-[#CBB27A]/10">
                          <RowIcon className="h-6 w-6 text-[#CBB27A]" strokeWidth={2} aria-hidden />
                        </div>
                        <div className="min-w-0 flex-1 text-left">
                          <p className="text-xs font-bold uppercase tracking-wider text-gray-500">{label}</p>
                          <p
                            className="mt-1.5 text-sm leading-relaxed text-gray-900"
                            style={{ fontFamily: "Poppins, sans-serif" }}
                          >
                            {text}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10 grid w-full gap-4 lg:grid-cols-3">
                    {NEARBY.map(({ title, note, icon: RowIcon, places }) => (
                      <div key={title} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                        <div className="mb-3 flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#CBB27A]/15 bg-[#CBB27A]/10">
                            <RowIcon className="h-5 w-5 text-[#CBB27A]" strokeWidth={2} aria-hidden />
                          </div>
                          <div>
                            <p className="text-base font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>
                              {title}
                            </p>
                            <p className="text-xs text-gray-500">{note}</p>
                          </div>
                        </div>
                        <ul className="space-y-1.5 text-left text-sm leading-relaxed text-gray-800" role="list">
                          {places.map((place) => (
                            <li key={place} className="flex gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#CBB27A]" aria-hidden />
                              <span style={{ fontFamily: "Poppins, sans-serif" }}>{place}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-10 w-full sm:mt-12">
                    <RamyugSiddharthViharMapEmbed />
                  </div>
                </section>

                <section className="mb-4 sm:mb-8" aria-labelledby="ncr-h2">
                  <SectionHeading id="ncr-h2" icon={Building2} title="Explore more in NCR" />
                  <ul className="grid w-full gap-3 sm:grid-cols-2 lg:grid-cols-4" role="list">
                    {NCR_LINKS.map((card) => (
                      <li key={card.href}>
                        <Link
                          href={card.href}
                          className="group flex h-full flex-col rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-[#CBB27A]/40 hover:shadow-md"
                        >
                          <span className="flex items-center justify-between gap-2">
                            <span className="font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>
                              {card.title}
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-gray-400 group-hover:text-[#CBB27A]" />
                          </span>
                          <span className="mt-1 text-left text-xs text-gray-600">{card.sub}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <aside
                id="ramyug-siddharth-vihar-sidebar"
                className="mt-10 hidden min-w-0 scroll-mt-[var(--site-header-total,6rem)] lg:sticky lg:top-[var(--site-header-total,6rem)] lg:mt-0 lg:block xl:top-[calc(var(--site-header-total,6rem)+1rem)]"
              >
                <RamyugSiddharthViharStickySidebar idPrefix="desk" />
              </aside>
            </div>
          </div>
        </main>

        <RamyugSiddharthViharFooterCta />
        <Footer />
      </div>
    </>
  );
}
