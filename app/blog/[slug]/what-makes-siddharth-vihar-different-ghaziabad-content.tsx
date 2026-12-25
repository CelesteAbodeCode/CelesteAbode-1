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
      "Mostly new 3 and 4 BHK towers on the Delhi-Meerut Expressway and NH-24. Club, parking, and lifts are new.",
    other:
      "Indirapuram, Vaishali, and Vasundhara still lead on ready 2 and 3 BHK in societies people already live in. Wave City is a large township further on the highway.",
  },
  {
    point: "The road",
    siddharth:
      "This is the expressway address in Ghaziabad. Drives to Delhi, Meerut, and many parts of Noida use the 14-lane stretch and NH-24.",
    other:
      "Vaishali and Indirapuram sit closer to metro and to inner Noida. Vasundhara and Raj Nagar Extension sit closer to Namo Bharat and to shops in the lanes.",
  },
  {
    point: "Asking in 2026",
    siddharth:
      "Asking prices for high-rise sit near ₹9,800 per sq ft on property websites, with listings from the mid-₹7,000s to about ₹12,000. SG Nakshatra quotes from about ₹8,899 per sq ft before PLC and GST.",
    other:
      "Indirapuram high-rise asks near ₹10,500 per sq ft. Older areas often cost more per sq ft because shops and schools are already in the lanes.",
  },
  {
    point: "Daily life",
    siddharth:
      "Quieter inside the project, wider roads, and a newer club. Shops are still growing around the new towers. That is how a new area starts.",
    other:
      "Indirapuram and Vaishali already have kirana, tuition, and chemist next door. That is why families who need keys this year still buy there.",
  },
  {
    point: "Who it fits",
    siddharth:
      "Buyers who want a new family-size flat, an expressway drive to office, and a few years for the area to grow.",
    other:
      "Buyers who want to move in now pick a ready society. Buyers who want a villa look at Forest Walk. Those are different needs, not worse areas.",
  },
];

export const whatMakesSiddharthViharDifferentGhaziabadFaqSchemaItems: {
  question: string;
  answer: string;
}[] = [
  {
    question: "What makes Siddharth Vihar different from other Ghaziabad residential areas?",
    answer:
      "Siddharth Vihar Ghaziabad is the new expressway address. You buy new 3 and 4 BHK towers on NH-24 and the Delhi-Meerut Expressway. Indirapuram, Vaishali, and Vasundhara already work as places to live now. Siddharth Vihar real estate is the newer housing on the highway.",
  },
  {
    question: "Is property in Siddharth Vihar Ghaziabad a good buy in 2026?",
    answer:
      "It can be, if you want a new home on the expressway and you can wait for possession. Asking prices sit near ₹9,800 per sq ft on property websites, often below Indirapuram high-rise. Confirm the unit cost, GST and possession date before you treat that headline as the full price.",
  },
  {
    question: "How is Siddharth Vihar different from Indirapuram?",
    answer:
      "Indirapuram is the ready city: shops, schools, and resale 2 and 3 BHK. Siddharth Vihar has newer towers, a quieter project, and a stronger expressway drive. Both are east Ghaziabad. Your move-in date and office decide which one you live in.",
  },
  {
    question: "How does Siddharth Vihar compare with Vaishali or Vasundhara?",
    answer:
      "Vaishali is an older area with a proven drive toward Delhi and core Noida. Vasundhara and Raj Nagar Extension often give more space for the money near Namo Bharat. Siddharth Vihar sells a new 3 or 4 BHK on NH-24. Same city. Different kind of home.",
  },
  {
    question: "What property is launching in Siddharth Vihar Ghaziabad?",
    answer:
      "SG Nakshatra is the Siddharth Vihar 3 and 4 BHK we show first, from about ₹8,899 per sq ft plus PLC and GST. AU Cosmos Corner is another Siddharth Vihar project. The Prestige City is the large Prestige township on the same NH-24 highway. Karyan has smaller flats on the highway.",
  },
  {
    question: "Is Siddharth Vihar cheaper than other Ghaziabad areas?",
    answer:
      "On asking rates, Siddharth Vihar high-rise is often below Indirapuram. That does not make every flat cheap. Add parking, GST on under-construction, and check the possession date. We quote the flat you will own.",
  },
  {
    question: "Is Siddharth Vihar good if I can wait a few years?",
    answer:
      "It can work if you do not need keys this year. You get new towers, expressway access, Namo Bharat on the Delhi-Ghaziabad-Meerut line since February 2026, and builders that include SG Group and Prestige on the same road. Match the possession date to your life. Do not book on expected price growth.",
  },
  {
    question: "Can Celeste Abode shortlist property in Siddharth Vihar Ghaziabad?",
    answer:
      "Yes. Tell us where you work, your budget, and whether you need keys this year or can wait. We handle the RERA papers. You do not have to hunt listings yourself. We take you to projects that match what you asked for.",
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
              Where Siddharth Vihar Sits in Ghaziabad
            </a>
          </li>
          <li>
            <a href="#siddharth-real-estate" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Siddharth Vihar Property Market Compared
            </a>
          </li>
          <li>
            <a href="#compare-table" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Siddharth Vihar vs Other Ghaziabad Areas
            </a>
          </li>
          <li>
            <a href="#property-siddharth" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Property Options in Siddharth Vihar
            </a>
          </li>
          <li>
            <a href="#who-helps" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Buying Property in Siddharth Vihar
            </a>
          </li>
          <li>
            <a href="#faq" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Siddharth Vihar Ghaziabad FAQs
            </a>
          </li>
        </ol>
      </nav>

      <section id="lead" className="scroll-mt-24 mb-12">
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Ghaziabad already has addresses that work. Indirapuram. Vaishali. Vasundhara. Raj Nagar Extension. Wave City.
          So why do buyers keep asking about Siddharth Vihar?
        </p>
        <blockquote className="my-8 border-l-4 border-[#CBB27A] bg-gray-50 px-5 py-4 text-[15px] leading-relaxed text-gray-800 md:text-base">
          Siddharth Vihar is the new expressway address in Ghaziabad. The older areas already have shops in the lanes.
          This one has the highway, the new towers, and time for the area to grow.
        </blockquote>
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          That is the difference. Other areas did not fail. They already work for daily life. A home here is a
          different kind of buy: a new 3 or 4 BHK on NH-24, at a price that still sits under many older high-rise
          asking rates. Explore{" "}
          <Link href={PROPERTIES_GHZ} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
            properties in Ghaziabad
          </Link>{" "}
          to compare this area with the ones you already know.
        </p>
      </section>

      <section id="siddharth-vihar-ghaziabad" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Where Siddharth Vihar Sits in Ghaziabad
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Siddharth Vihar sits on the Delhi-Meerut Expressway and NH-24. That is why people who work in
            Delhi, Meerut, and many parts of Noida look here. Shaheed Sthal metro is a short drive. Namo Bharat has
            been running on the Delhi-Ghaziabad-Meerut line since February 2026. Check the drive to your office in the
            morning. The highway is why this area works.
          </p>
          <p>
            Inside the projects you get new family-size flats: 3 and 4 BHK, wider insides, and a club that is not 15
            years old. Shops grow around the towers as they finish. That is how every new Ghaziabad area has started.
            Vaishali and Indirapuram already finished that stage. Siddharth Vihar is in this stage now.
          </p>
          <p>
            The home we show first here is{" "}
            <Link href={SG_NAKSHATRA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              SG Nakshatra
            </Link>
            : 3 and 4 BHK on NH-24, from about ₹8,899 per sq ft plus PLC and GST.{" "}
            <Link href={AU_COSMOS} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              AU Cosmos Corner
            </Link>{" "}
            is the other Siddharth Vihar project.{" "}
            <Link href={PRESTIGE_CITY} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              The Prestige City
            </Link>{" "}
            is the large Prestige township on the same highway. Buyers considering it should evaluate construction,
            possession, pricing and the township offering before making a decision.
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
          Siddharth Vihar sits on the expressway. That road is why buyers look here.
        </figcaption>
      </figure>

      <section id="siddharth-real-estate" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Siddharth Vihar Property Market Compared
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Most of the stock here is new supply. Asking prices for high-rise sit near ₹9,800 per sq ft on property
            websites. That is often below Indirapuram high-rise near ₹10,500. You still add parking and GST on
            under-construction. The full amount you pay is what matters. Compare the actual flat, not an average.
          </p>
          <p>
            Other Ghaziabad areas offer a different kind of certainty. Indirapuram has more resale flats and rental
            demand today. Vaishali has a proven daily drive. Vasundhara and Raj Nagar Extension often cost less for
            the space you get.{" "}
            <Link href={FUSION_VASUNDHARA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Fusion Vasundhara
            </Link>{" "}
            and{" "}
            <Link href={PERIGON_VASUNDHARA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Perigon Vasundhara
            </Link>{" "}
            are the projects we show if you want that area. Wave City is a larger township further on the highway.{" "}
            <Link href={FOREST_WALK} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Forest Walk Villa
            </Link>{" "}
            is a villa, not a Siddharth Vihar flat.
          </p>
          <p>
            What this area does better is the mix of a new tower, an expressway drive, and a lower asking rate than
            many older high-rise pockets. That is why people who will live here, and people who can wait for
            construction, both look here.{" "}
            <Link href={KARYAN_NH24} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Karyan on NH-24
            </Link>{" "}
            has smaller flats on the same road if a 3 BHK at Nakshatra is above your EMI.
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
          New 3 and 4 BHK on NH-24. That is the typical product here.
        </figcaption>
      </figure>

      <section id="compare-table" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Siddharth Vihar vs Other Ghaziabad Areas
        </h2>
        <p className="mb-6 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Other Ghaziabad areas are not the problem. They suit a different buyer. Read the row that matches how you
          will use the home.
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
          Property Options in Siddharth Vihar
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            This area is worth a look if you want a new home on the expressway. SG Nakshatra is the 3 and 4 BHK we
            show first. The Prestige City is the township on the same NH-24 stretch if you want Prestige scale and can
            wait for construction. AU Cosmos Corner is also in Siddharth Vihar.
          </p>
          <p>
            That mix is what other residential areas in Ghaziabad do not offer in one place: new high-rise, a large
            Prestige township next door, and a highway that already carries Delhi NCR traffic. You can still buy a
            ready floor in Indirapuram if you need keys this year. You can still buy Vasundhara if you need to keep
            the budget tighter. Siddharth Vihar is for the buyer who wants the new address.
          </p>
          <p>
            We treat RERA as our job. We read the papers for the tower you are actually buying. You do not get sent to
            a government website. Clean papers are how a buy on this highway should start. See{" "}
            <Link href={FLATS_GHZ} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              flats in Ghaziabad
            </Link>{" "}
            if you want the rest of the city as well.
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
          A new expressway home is one choice. Other areas suit buyers who need to live in now.
        </figcaption>
      </figure>

      <section id="who-helps" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Buying Property in Siddharth Vihar
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Tell us the drive to office, the budget, and whether you need keys this year. We compare SG Nakshatra and
            The Prestige City with Indirapuram or Vasundhara if that still helps, then take you to the projects that
            match.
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
                Tell us where you work, your budget, and whether you want Siddharth Vihar or another Ghaziabad area. We will visit these places with you.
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
          Siddharth Vihar Ghaziabad FAQs
        </h2>
        <SobhaRivanaFaqAccordion items={whatMakesSiddharthViharDifferentGhaziabadFaqSchemaItems} />
      </section>
    </div>
  );
}
