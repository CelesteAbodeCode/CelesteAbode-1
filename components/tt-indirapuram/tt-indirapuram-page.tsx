import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Car,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  MapPin,
  Plane,
  Route,
  Shield,
  ShoppingBag,
  Sparkles,
  Train,
  Trees,
  Waves,
  Zap,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PropertyScrollFootnote, PropertyScrollSubtext } from "@/components/property-scroll-footnote";
import { FloorPlansSection } from "@/components/property-public/floor-plans-section";
import { BreadcrumbSchema } from "@/lib/structured-data";
import {
  TT_INDIRAPURAM_DEVELOPER,
  TT_INDIRAPURAM_LAYOUT_PDF,
  TT_INDIRAPURAM_PROJECT_NAME,
  TT_INDIRAPURAM_SLUG,
} from "@/lib/tt-indirapuram-assets";
import { TtIndirapuramHero } from "./tt-indirapuram-hero";
import { TtIndirapuramFooterCta } from "./tt-indirapuram-footer-cta";
import {
  TtIndirapuramMapEmbed,
  TtIndirapuramStickySidebar,
} from "./tt-indirapuram-sticky-sidebar";

const PROJECT_NAME = TT_INDIRAPURAM_PROJECT_NAME;

const SNAPSHOT = [
  "Phase 2 of T&T's Indirapuram project. 6.65 acres in total, with 3 towers (A1, A2 and A3) going up to G+35 floors, as marketed.",
  "388 homes, all 3 BHK. Six layouts from 2,040 to 2,415 sq ft, each with 3 or 4 toilets and a puja, store, dressing or study room, as marketed.",
  "Pre-launch price of Rs. 9,499 per sq ft against the original Rs. 11,000. A saving of about Rs. 30 to 36 lakh, for a limited period only, as marketed.",
  "Biophilic, nature-led planning. A swimming pool, a large central park, and the clubhouse already built in Phase 1.",
];

const WHY_TT = [
  "Building homes in Delhi NCR since 2018, with a focus on the Siddharth Vihar and Indirapuram belt.",
  "Known in Ghaziabad for T Homes, Digitown, Eutopia and The Blue in Siddharth Vihar, and Atlas in Raj Nagar Extension.",
  "Puts open space, greenery and natural light at the centre of its planning.",
  "Phase 1 of this project, Meadows 1 to 3, and its clubhouse are already part of the same site.",
];

const AMENITIES: { label: string; icon: LucideIcon }[] = [
  { label: "Biophilic, Nature-Led Design", icon: Trees },
  { label: "Swimming Pool with Landscaped Deck", icon: Waves },
  { label: "Clubhouse (Built in Phase 1)", icon: Sparkles },
  { label: "Large Central Park with Walking Paths", icon: Trees },
  { label: "Landscaped Green Belt Around the Site", icon: Trees },
  { label: "9 m and 7.5 m Wide Internal Roads", icon: Route },
  { label: "Separate Entry and Exit Gates", icon: Shield },
  { label: "Covered Car Parking", icon: Car },
];

const LOCATION_ADVANTAGE: { label: string; text: string; icon: LucideIcon }[] = [
  { label: "Hospital", text: "Yashoda Medicity, about 1.5 km", icon: HeartPulse },
  { label: "Landmark", text: "Indirapuram Habitat Centre, about 2.5 km", icon: MapPin },
  { label: "RRTS Station", text: "Sahibabad RRTS Station, about 3.5 km", icon: Zap },
  { label: "Metro Station", text: "Noida Electronic City Metro Station, about 5 km", icon: Train },
  { label: "Landmark", text: "Akshardham Temple, Delhi, about 16 km", icon: Landmark },
  { label: "Airport", text: "IGI Airport, about 40 km", icon: Plane },
  { label: "Shopping", text: "Shipra Mall and Mahagun Metro Mall are close by", icon: ShoppingBag },
  { label: "Highway", text: "NH-24 and Vaishali Metro are a short drive away", icon: Route },
];

const NCR_LINKS = [
  { href: "/properties-in-ghaziabad", title: "Ghaziabad", sub: "Indirapuram and NH-24" },
  { href: "/properties-in-noida", title: "Noida", sub: "Expressway and Sector 150" },
  { href: "/properties-in-greater-noida", title: "Greater Noida", sub: "West and new sectors" },
  { href: "/pre-launch-properties", title: "Pre-Launch", sub: "EOI-stage projects only" },
];

function PropertySectionTitle({ section }: { section: string }) {
  return (
    <>
      <span className="block">{PROJECT_NAME}</span>
      <span className="block">{section}</span>
    </>
  );
}

function SectionHeading({
  icon: Icon,
  title,
  subtitle,
  id,
}: {
  icon: LucideIcon;
  title: ReactNode;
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

export function TtIndirapuramPage() {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.celesteabode.com";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: PROJECT_NAME,
    description:
      "T&T Group pre-launch Phase 2 high-rise apartments in Indirapuram, Ghaziabad. 3 BHK only. Starting Rs. 1.94 Cr. Pre-launch BSP Rs. 9,499 per sq ft. RERA awaited.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Indirapuram, Ghaziabad",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    developer: { "@type": "Organization", name: TT_INDIRAPURAM_DEVELOPER },
    numberOfBedrooms: ["3"],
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
            url: `${site}/properties-in-ghaziabad/${TT_INDIRAPURAM_SLUG}`,
          },
        ]}
      />

      <div className="min-h-screen bg-white text-gray-900 antialiased">
        <Header />

        <main className="pb-8 pt-0">
          <TtIndirapuramHero />

          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:px-12 md:py-16">
            <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_288px] lg:items-start lg:gap-x-6 xl:gap-x-8">
              <div className="min-w-0 w-full">
                <section className="mb-12 w-full min-w-0 sm:mb-16 md:mb-24" aria-labelledby="snapshot-h2">
                  <SectionHeading
                    id="snapshot-h2"
                    icon={Home}
                    title={<PropertySectionTitle section="Project Snapshot" />}
                  />
                  <ul className="grid w-full min-w-0 gap-3 sm:grid-cols-2" role="list">
                    {SNAPSHOT.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 rounded-xl border border-gray-200 bg-white px-4 py-4 text-left text-sm font-normal leading-snug text-gray-900 shadow-sm"
                        style={{ fontFamily: "Poppins, sans-serif" }}
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#CBB27A]" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <PropertyScrollFootnote>
                    Starting Rs. 1.94 Cr. Onwards. Pre-launch BSP Rs. 9,499 per sq ft, as marketed. Possession to be announced. RERA awaited.
                  </PropertyScrollFootnote>
                </section>

                <section className="mb-12 sm:mb-16 md:mb-24" aria-labelledby="floor-plans-h2">
                  <SectionHeading
                    id="floor-plans-h2"
                    icon={Layers}
                    title={<PropertySectionTitle section="Floor Plan and Site Layouts" />}
                  />
                  <div className="w-full">
                    <FloorPlansSection
                      propertyName={PROJECT_NAME}
                      propertySlug={TT_INDIRAPURAM_SLUG}
                      floorPlanUrl={TT_INDIRAPURAM_LAYOUT_PDF}
                    />
                  </div>
                </section>

                <div className="mb-10 scroll-mt-[var(--site-header-total,6rem)] lg:hidden">
                  <TtIndirapuramStickySidebar idPrefix="mob-bro" part="brochure" />
                </div>

                <section className="mb-12 sm:mb-16 md:mb-24" aria-labelledby="why-tt-h2">
                  <SectionHeading
                    id="why-tt-h2"
                    icon={Building2}
                    title={<PropertySectionTitle section="Why Choose T&T Group" />}
                    subtitle="A Ghaziabad developer with a visible presence across Siddharth Vihar, Indirapuram and Raj Nagar Extension."
                  />
                  <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2" role="list">
                    {WHY_TT.map((line) => (
                      <li
                        key={line}
                        className="rounded-2xl border border-gray-200 bg-gray-50/80 px-5 py-4 text-left text-sm font-normal leading-relaxed text-gray-900"
                        style={{ fontFamily: "Poppins, sans-serif" }}
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                </section>

                <div className="mb-10 scroll-mt-[var(--site-header-total,6rem)] lg:hidden">
                  <TtIndirapuramStickySidebar idPrefix="mob-call" part="callback" />
                </div>

                <section className="mb-12 sm:mb-16 md:mb-24" aria-labelledby="amenities-h2">
                  <SectionHeading
                    id="amenities-h2"
                    icon={Sparkles}
                    title={<PropertySectionTitle section="Key Amenities" />}
                    subtitle="As marketed for Phase 2. The full amenity list will be confirmed after RERA."
                  />
                  <div className="grid w-full grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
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
                  <SectionHeading
                    id="location-advantage-h2"
                    icon={MapPin}
                    title={<PropertySectionTitle section="Location Advantage" />}
                    subtitle="Distances as marketed from Indirapuram, Ghaziabad."
                  />
                  <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
                    {LOCATION_ADVANTAGE.map(({ label, text, icon: RowIcon }, index) => (
                      <li
                        key={`${label}-${index}`}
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
                  <div className="mt-10 w-full sm:mt-12">
                    <TtIndirapuramMapEmbed />
                  </div>
                </section>

                <section className="mb-4 sm:mb-8" aria-labelledby="ncr-h2">
                  <SectionHeading
                    id="ncr-h2"
                    icon={Building2}
                    title={<PropertySectionTitle section="Explore more in NCR" />}
                  />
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
                id="tt-indirapuram-sidebar"
                className="mt-10 hidden min-w-0 scroll-mt-[var(--site-header-total,6rem)] lg:sticky lg:top-[var(--site-header-total,6rem)] lg:mt-0 lg:block xl:top-[calc(var(--site-header-total,6rem)+1rem)]"
              >
                <TtIndirapuramStickySidebar idPrefix="desk" />
              </aside>
            </div>
          </div>
        </main>

        <TtIndirapuramFooterCta />
        <Footer />
      </div>
    </>
  );
}
