import Image from "next/image";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { SobhaRivanaFaqAccordion } from "./sobha-rivana-faq-accordion";

const CONSULT = "/request-a-free-consultation";
const PROPERTIES_GHZ = "/properties-in-ghaziabad";
const FLATS_GHZ = "/flats-in-ghaziabad";
const SG_NAKSHATRA = "/properties-in-ghaziabad/sg-nakshatra-siddharth-vihar-nh24-ghaziabad";
const PRESTIGE_CITY = "/properties-in-ghaziabad/the-prestige-city-indirapuram-extension-nh24-ghaziabad";
const AU_COSMOS = "/properties-in-ghaziabad/au-cosmos-corner-siddharth-vihar-ghaziabad";
const KARYAN_NH24 = "/properties-in-ghaziabad/karyan-nh24-ghaziabad";
const FUSION_VASUNDHARA = "/properties-in-ghaziabad/fusion-vasundhara";
const PERIGON_VASUNDHARA = "/properties-in-ghaziabad/perigon-vasundhara";
const FOREST_WALK = "/properties-in-ghaziabad/forest-walk-villa";

const VISUAL_1 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/blog_siddarthvihar_connectivity/siddarthvihar_2.webp";

const VISUAL_2 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/Blog%3A%20What%20Makes%20Siddharth%20Vihar%20Different%20from%20Other%20Ghaziabad%20Residential%20Area/Modern%20High-Rise%20City%20Corridor.webp";

const VISUAL_3 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/Blog%3A%20What%20Makes%20Siddharth%20Vihar%20Different%20from%20Other%20Ghaziabad%20Residential%20Area/Urban%20Expressway%20Amid%20High-Rise%20Construction.webp";

const COMPARE_ROWS: { point: string; siddharth: string; other: string }[] = [
  {
    point: "What you buy",
    siddharth:
      "Mostly new 3 and 4 BHK towers on the Delhi-Meerut Expressway and NH-24. Club, parking, and lifts are current product.",
    other:
      "Indirapuram, Vaishali, and Vasundhara still lead on ready 2 and 3 BHK in live societies. Wave City is a township hold further out.",
  },
  {
    point: "The road",
    siddharth:
      "This is the expressway address in Ghaziabad. Delhi, Meerut, and many Noida trips sit on the 14-lane stretch and NH-24.",
    other:
      "Vaishali and Indirapuram sit closer to metro and inner Noida last-mile. Vasundhara and Raj Nagar Extension lean on RRTS and daily retail.",
  },
  {
    point: "Asking in 2026",
    siddharth:
      "Portal asking for high-rise is near ₹9,800 per sq ft, with listings from the mid-₹7,000s to about ₹12,000. SG Nakshatra quotes from about ₹8,899 per sq ft before PLC and GST.",
    other:
      "Indirapuram high-rise asks near ₹10,500 per sq ft. Settled pockets often cost more per sq ft because shops and schools are already in the lanes.",
  },
  {
    point: "Daily life",
    siddharth:
      "Quieter internals, wider roads, newer club living. Shops are growing around the new towers. That is how a new grid starts.",
    other:
      "Indirapuram and Vaishali already have kirana, tuition, and chemist next door. That is why families who need keys this year still buy there.",
  },
  {
    point: "Who it fits",
    siddharth:
      "Buyers who want a new family-size flat, an expressway commute, and a hold of a few years. Siddharth Vihar real estate is built for that clock.",
    other:
      "Buyers who want to move in now pick a live society. Buyers who want a villa look at Forest Walk. Both jobs exist. This pocket does a different one.",
  },
];

export const whatMakesSiddharthViharDifferentGhaziabadFaqSchemaItems: {
  question: string;
  answer: string;
}[] = [
  {
    question: "What makes Siddharth Vihar different from other Ghaziabad residential areas?",
    answer:
      "Siddharth Vihar Ghaziabad is the new expressway address. You buy current 3 and 4 BHK towers on NH-24 and the Delhi-Meerut Expressway. Indirapuram, Vaishali, and Vasundhara already work as live-in grids. Siddharth Vihar real estate is the newer product on the highway.",
  },
  {
    question: "Is property in Siddharth Vihar Ghaziabad a good buy in 2026?",
    answer:
      "Yes if you want a new home on the expressway and you can match the handover date. Asking sits near ₹9,800 per sq ft on portals, often below Indirapuram high-rise. That entry, plus a national-scale township next door, is why patient buyers look here.",
  },
  {
    question: "How is Siddharth Vihar different from Indirapuram?",
    answer:
      "Indirapuram is the ready city: shops, schools, and resale 2 and 3 BHK. Siddharth Vihar is newer towers, quieter internals, and a stronger expressway commute. Both are east Ghaziabad. Your move-in date and office decide which one you live in.",
  },
  {
    question: "How does Siddharth Vihar compare with Vaishali or Vasundhara?",
    answer:
      "Vaishali is an established commute grid toward Delhi and core Noida. Vasundhara and Raj Nagar Extension sell room-per-rupee near RRTS. Siddharth Vihar sells a new 3 or 4 BHK on NH-24. Different jobs. Same city.",
  },
  {
    question: "What property is launching in Siddharth Vihar Ghaziabad?",
    answer:
      "SG Nakshatra is the Siddharth Vihar 3 and 4 BHK we tour first, from about ₹8,899 per sq ft plus PLC and GST. AU Cosmos Corner is another Siddharth Vihar shortlist. The Prestige City is the large Prestige township on the same NH-24 corridor. Karyan lists smaller plans on the highway.",
  },
  {
    question: "Is Siddharth Vihar cheaper than other Ghaziabad areas?",
    answer:
      "On asking rates, Siddharth Vihar high-rise is often below Indirapuram. That does not make every unit cheap. Add parking, GST on under-construction, and the possession date. We price the stack you will own.",
  },
  {
    question: "Is Siddharth Vihar good for a longer-run hold?",
    answer:
      "Yes. New product, expressway access, Namo Bharat on the Delhi-Ghaziabad-Meerut line since February 2026, and a builder mix that includes SG Group and Prestige on the same road. Returns are not guaranteed. The setup is built for people who can wait a few years.",
  },
  {
    question: "Can Celeste Abode shortlist property in Siddharth Vihar Ghaziabad?",
    answer:
      "Yes. Tell us office, budget, and whether you need keys this year or a longer hold. We handle the RERA file. You do not chase a portal. We take you to sites that still fit.",
  },
];

const CTA_SIZER_LABELS = ["Properties in Ghaziabad", "Book a free consultation"] as const;

const CTA_SIZER =
  "invisible col-start-1 row-start-1 block h-0 max-h-0 overflow-hidden whitespace-nowrap px-5 py-2.5 text-sm font-medium font-poppins";

export function WhatMakesSiddharthViharDifferentGhaziabadCtaPair({
  direction = "column",
  hero = false,
}: {
  direction?: "row" | "column";
  hero?: boolean;
}) {
  const linkShared =
    "col-start-1 row-start-1 flex w-full items-center justify-center whitespace-nowrap rounded-xl px-5 py-2.5 text-center text-sm font-medium";

  const renderCell = (href: string, label: string, variant: "primary" | "secondary") => (
    <div className="grid justify-items-stretch">
      {CTA_SIZER_LABELS.map((sizerLabel) => (
        <span key={sizerLabel} className={CTA_SIZER} aria-hidden>
          {sizerLabel}
        </span>
      ))}
      <Link
        href={href}
        className={
          variant === "primary"
            ? `${linkShared} bg-[#CBB27A] text-[#0f1112] transition hover:bg-[#d4c48a] ${hero ? "font-poppins" : ""}`
            : `${linkShared} border border-white/30 bg-white/10 text-white transition hover:bg-white/15 ${hero ? "font-poppins backdrop-blur-sm" : ""}`
        }
      >
        {label}
      </Link>
    </div>
  );

  return (
    <div
      className={
        direction === "row"
          ? "grid w-max max-w-full grid-cols-1 gap-3 sm:grid-cols-2"
          : "grid w-max max-w-full grid-cols-1 gap-3"
      }
    >
      {renderCell(PROPERTIES_GHZ, "Properties in Ghaziabad", "primary")}
      {renderCell(CONSULT, "Book a free consultation", "secondary")}
    </div>
  );
}

export function WhatMakesSiddharthViharDifferentGhaziabadContent() {
  return (
    <div className="blog-article font-poppins">
      <nav
        className="mb-12 rounded-2xl border border-gray-100 bg-gray-50/90 p-6"
        aria-label="Article contents"
      >
        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#CBB27A]">On this page</p>
        <ol className="space-y-2.5 text-sm text-gray-700">
          <li>
            <a href="#lead" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Introduction
            </a>
          </li>
          <li>
            <a href="#siddharth-vihar-ghaziabad" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Siddharth Vihar Ghaziabad
            </a>
          </li>
          <li>
            <a href="#siddharth-real-estate" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Siddharth Vihar Real Estate
            </a>
          </li>
          <li>
            <a href="#compare-table" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              How It Compares
            </a>
          </li>
          <li>
            <a href="#property-siddharth" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Property in Siddharth Vihar Ghaziabad
            </a>
          </li>
          <li>
            <a href="#who-helps" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              How We Help
            </a>
          </li>
          <li>
            <a href="#faq" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Questions People Actually Ask
            </a>
          </li>
        </ol>
      </nav>

      <section id="lead" className="scroll-mt-24 mb-12">
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Ghaziabad already has addresses that work. Indirapuram. Vaishali. Vasundhara. Raj Nagar Extension. Wave City.
          So why do buyers keep asking about Siddharth Vihar Ghaziabad?
        </p>
        <blockquote className="my-8 border-l-4 border-[#CBB27A] bg-gray-50 px-5 py-4 text-[15px] leading-relaxed text-gray-800 md:text-base">
          Siddharth Vihar is the new expressway address in Ghaziabad. The older pockets already have the lanes. This
          one has the road, the new towers, and the longer hold.
        </blockquote>
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          That is the difference. Not that other areas failed. They did their job. Property in Siddharth Vihar
          Ghaziabad is a different job: a current 3 or 4 BHK on NH-24, at an entry that still sits under many settled
          high-rise asks. Start from{" "}
          <Link href={PROPERTIES_GHZ} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
            Properties in Ghaziabad
          </Link>{" "}
          and we will put this pocket next to the ones you already know.
        </p>
      </section>

      <section id="siddharth-vihar-ghaziabad" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Siddharth Vihar Ghaziabad
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Siddharth Vihar Ghaziabad sits on the Delhi-Meerut Expressway and NH-24. That is why Delhi, Meerut, and
            many Noida commuters land here. Shaheed Sthal metro is a short hop. Namo Bharat has been running on the
            Delhi-Ghaziabad-Meerut line since February 2026. Time the gate at 9 a.m. The road is the product.
          </p>
          <p>
            Inside the projects, the story is new family-size flats. 3 and 4 BHK. Wider internals. A club that is not
            15 years old. Shops grow around the towers as they finish. That is how every new Ghaziabad grid has
            started. Vaishali and Indirapuram already finished that chapter. Siddharth Vihar is writing this one.
          </p>
          <p>
            The home we tour first here is{" "}
            <Link href={SG_NAKSHATRA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              SG Nakshatra
            </Link>
            : 3 and 4 BHK on NH-24, from about ₹8,899 per sq ft plus PLC and GST.{" "}
            <Link href={AU_COSMOS} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              AU Cosmos Corner
            </Link>{" "}
            is the other Siddharth Vihar shortlist.{" "}
            <Link href={PRESTIGE_CITY} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              The Prestige City
            </Link>{" "}
            is the large Prestige township on the same highway, built for a longer run.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_1}
            alt="Siddharth Vihar Ghaziabad: new towers beside the Delhi-Meerut Expressway and NH-24"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Siddharth Vihar Ghaziabad sits on the expressway. That road is why this pocket is on 2026 shortlists.
        </figcaption>
      </figure>

      <section id="siddharth-real-estate" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Siddharth Vihar Real Estate
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Siddharth Vihar real estate in 2026 is new supply. Portal asking for high-rise sits near ₹9,800 per sq ft.
            That is often below Indirapuram high-rise near ₹10,500. You still add parking and GST on under-construction.
            The all-in number is what you hold. We price the unit, not the average.
          </p>
          <p>
            Other Ghaziabad pockets sell a different kind of certainty. Indirapuram has resale depth and rental demand
            today. Vaishali has a settled commute. Vasundhara and Raj Nagar Extension stretch the rupee further.{" "}
            <Link href={FUSION_VASUNDHARA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Fusion Vasundhara
            </Link>{" "}
            and{" "}
            <Link href={PERIGON_VASUNDHARA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Perigon Vasundhara
            </Link>{" "}
            are those compares if you want that grid. Wave City is a longer township hold.{" "}
            <Link href={FOREST_WALK} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Forest Walk Villa
            </Link>{" "}
            is a villa product, not a Siddharth Vihar flat.
          </p>
          <p>
            What Siddharth Vihar real estate does better is the mix of a new tower, an expressway gate, and an entry
            that still leaves room for a hold. That is why investors and end users who can wait both look here.{" "}
            <Link href={KARYAN_NH24} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Karyan on NH-24
            </Link>{" "}
            is the smaller-plan compare on the same road if 3 BHK at Nakshatra is past your EMI.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_2}
            alt="Siddharth Vihar real estate on the expressway corridor: high-rise towers beside metro and NH-24"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          New 3 and 4 BHK on NH-24. That is the Siddharth Vihar real estate product in 2026.
        </figcaption>
      </figure>

      <section id="compare-table" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          How It Compares
        </h2>
        <p className="mb-6 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Other Ghaziabad areas are not the problem. They do a different job. Read the row that matches how you will
          use the home.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full min-w-[640px] text-left text-sm text-gray-700">
            <thead className="bg-[#0f1112] text-xs font-semibold uppercase tracking-wide text-white">
              <tr>
                <th className="px-4 py-3">Point</th>
                <th className="px-4 py-3">Siddharth Vihar</th>
                <th className="px-4 py-3">Other Ghaziabad Areas</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.point} className="border-t border-gray-200 odd:bg-white even:bg-gray-50/80">
                  <td className="px-4 py-3 align-top font-semibold text-gray-900">{row.point}</td>
                  <td className="px-4 py-3 align-top">{row.siddharth}</td>
                  <td className="px-4 py-3 align-top">{row.other}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="property-siddharth" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Property in Siddharth Vihar Ghaziabad
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Property in Siddharth Vihar Ghaziabad is a 2026 shortlist if you want a new home on the expressway. SG
            Nakshatra is the 3 and 4 BHK we walk first. The Prestige City is the township on the same NH-24 stretch if
            you want Prestige and a longer hold. AU Cosmos Corner keeps you on the Siddharth Vihar gate.
          </p>
          <p>
            That mix is what other residential areas in Ghaziabad do not offer in one place: current high-rise, a
            national township next door, and a highway that already carries Delhi NCR traffic. You can still buy a
            ready floor in Indirapuram if you need keys this year. You can still buy Vasundhara if the rupee has to
            stretch. Siddharth Vihar is for the buyer who wants the new address.
          </p>
          <p>
            We treat RERA as our job. We read the file for the tower you are actually buying. You do not get sent to a
            government portal. Clean papers are how a hold on this highway should start. See{" "}
            <Link href={FLATS_GHZ} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              flats in Ghaziabad
            </Link>{" "}
            if you want the wider city next to this pocket.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_3}
            alt="Property in Siddharth Vihar Ghaziabad: urban expressway amid high-rise construction"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Property in Siddharth Vihar Ghaziabad is the new expressway home. Other pockets keep the live-in job.
        </figcaption>
      </figure>

      <section id="who-helps" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          How We Help
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            We work for the buyer in Ghaziabad. You tell us the commute, the budget, and whether Siddharth Vihar is
            the home or the hold. We put SG Nakshatra and The Prestige City next to Indirapuram or Vasundhara if that
            still helps, then we take you to the gate.
          </p>
        </div>

        <div
          id="next-step"
          className="scroll-mt-24 mt-8 overflow-hidden rounded-2xl border border-[#CBB27A]/35 bg-gradient-to-b from-[#0f1112] via-[#12151a] to-[#0c0e10] shadow-lg"
        >
          <div className="flex items-start gap-3 border-b border-[#CBB27A]/25 bg-[#CBB27A]/12 px-4 py-4 sm:px-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0f1112] ring-1 ring-[#CBB27A]/40">
              <Building2 className="size-5 text-[#CBB27A]" aria-hidden />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#CBB27A]">Ready to shortlist?</p>
              <p className="mt-1 text-sm leading-snug text-white/70">
                Tell us office, budget, and Siddharth Vihar or another Ghaziabad pocket. We will walk the gate with
                you.
              </p>
            </div>
          </div>
          <div className="flex justify-center px-4 py-4 sm:px-5">
            <WhatMakesSiddharthViharDifferentGhaziabadCtaPair direction="column" hero />
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 mb-14">
        <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Questions People Actually Ask
        </h2>
        <SobhaRivanaFaqAccordion items={whatMakesSiddharthViharDifferentGhaziabadFaqSchemaItems} />
      </section>
    </div>
  );
}
