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
const ELIGO_WAVE = "/properties-in-ghaziabad/eligo-wave-city-ghaziabad";
const GAUR_NYC = "/properties-in-ghaziabad/gaur-nyc-residences-wave-city-ghaziabad";

const HERO_FOLDER =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/Blog%3A%20Best%20areas%20near%20Siddharth%20Vihar";

const VISUAL_1 = `${HERO_FOLDER}/Best%20areas%20near%20Siddharth%20Vihar_2.webp`;
const VISUAL_2 = `${HERO_FOLDER}/Best%20areas%20near%20Siddharth%20Vihar_3.webp`;
const VISUAL_3 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/Blog%3A%20What%20Makes%20Siddharth%20Vihar%20Different%20from%20Other%20Ghaziabad%20Residential%20Area/Urban%20Expressway%20Amid%20High-Rise%20Construction.webp";

const COMPARE_ROWS: { area: string; why: string; buyIf: string }[] = [
  {
    area: "Siddharth Vihar",
    why: "On NH-24 and the Delhi-Meerut Expressway. New 3 and 4 BHK. Asking prices on property websites sit near ₹9,300 to ₹9,800 per sq ft. Shaheed Sthal metro is a short drive. Namo Bharat has been running since February 2026.",
    buyIf: "You want a new home on the expressway and can wait for construction. Start with SG Nakshatra and AU Cosmos Corner.",
  },
  {
    area: "Indirapuram Extension / NH-24",
    why: "Same highway as Siddharth Vihar. Large new townships. Prestige Group's first NCR township is here. Karyan has smaller flats on NH-24. This is not old Indirapuram with ready shops in every lane.",
    buyIf: "You want a township, or a smaller EMI, on the same road. See The Prestige City and Karyan on NH-24.",
  },
  {
    area: "Indirapuram",
    why: "About 2 to 4 km away, often 10 minutes by car. Ready 2 and 3 BHK, schools, malls, and chemist shops in the lanes. Asking prices for high-rise sit near ₹9,950 to ₹10,500 per sq ft.",
    buyIf: "You need keys this year and shops already next door. This is the place to live now, next to Siddharth Vihar.",
  },
  {
    area: "Vasundhara",
    why: "A settled family area, quieter than Indirapuram. Asking prices sit near ₹9,800 per sq ft. Amity and other schools are nearby. Fusion Vasundhara and Perigon Vasundhara are the listings we show.",
    buyIf: "You want a ready society and still want to stay in east Ghaziabad, a short drive from Siddharth Vihar.",
  },
  {
    area: "Vaishali",
    why: "Blue Line metro. People who work in Delhi and Noida Sector 62 already use it. Asking prices sit near ₹9,650 per sq ft. Max and other hospitals are nearby.",
    buyIf: "You need metro within walking distance. Still see Siddharth Vihar if you also want a new tower on this side of Ghaziabad.",
  },
  {
    area: "Wave City / NH-24",
    why: "Further on the same highway. Planned township with larger flats. Asking prices often sit near ₹8,000 per sq ft. Eligo and Gaur NYC Residences are two Wave City projects we list.",
    buyIf: "You want a large township and can wait longer. You are fine driving more on NH-24 instead of living next to Shaheed Sthal.",
  },
];

export const bestAreasBuyFlatNearSiddharthViharFaqSchemaItems: {
  question: string;
  answer: string;
}[] = [
  {
    question: "Which are the best areas to buy a flat near Siddharth Vihar, Ghaziabad?",
    answer:
      "Choose Siddharth Vihar if you want a new 3 or 4 BHK on NH-24. Choose Indirapuram if you need a ready society. Choose Indirapuram Extension if you want a township on the same highway. Choose Vasundhara if you want a quieter family area that is already built. Choose Wave City if you want a large township further on NH-24 and can wait. Choose Vaishali if metro is the first need.",
  },
  {
    question: "Where should I look for property near Siddharth Vihar?",
    answer:
      "Start in Siddharth Vihar with SG Nakshatra and AU Cosmos Corner. Then see Indirapuram Extension for The Prestige City and Karyan. Then see Indirapuram if you want a ready home. That covers most buyers looking for property near Siddharth Vihar in 2026.",
  },
  {
    question: "Are there cheaper flats near Siddharth Vihar Ghaziabad?",
    answer:
      "Yes. Karyan on NH-24 has smaller 2 BHK and 2 BHK plus study flats. Wave City flats often cost less per sq ft than high-rise in Siddharth Vihar. Vasundhara can also cost less if you want a ready society. We quote the actual flat, not an average from a property website.",
  },
  {
    question: "Is Indirapuram better than Siddharth Vihar for a family?",
    answer:
      "Indirapuram is better if you need shops and schools in the lanes this year. Siddharth Vihar is better if you want a new tower, a quieter project, and the expressway. They are a few kilometres apart. Check the drive from both areas to your office in the morning.",
  },
  {
    question: "Is Vasundhara close enough to count as near Siddharth Vihar?",
    answer:
      "Yes, if you are looking across east Ghaziabad. The morning drive from Vasundhara is different from NH-24, but many families still compare it when they look at flats near Siddharth Vihar Ghaziabad. Fusion Vasundhara and Perigon Vasundhara are the two projects we show there.",
  },
  {
    question: "Should I buy in Wave City instead of Siddharth Vihar?",
    answer:
      "Buy in Wave City if you want a large township and can wait longer. Buy in Siddharth Vihar if you want to stay closer to Indirapuram, Shaheed Sthal, and Noida Sector 62. Both sit on a growing highway. Pick the one with a better daily drive to your office.",
  },
  {
    question: "What is the price of flats near Siddharth Vihar Ghaziabad in 2026?",
    answer:
      "Siddharth Vihar high-rise asks near ₹9,300 to ₹9,800 per sq ft on property websites. SG Nakshatra quotes from about ₹8,899 per sq ft plus PLC and GST. Indirapuram high-rise sits near ₹9,950 to ₹10,500. Vasundhara sits near ₹9,800. Wave City is often lower. Add parking and GST before you fix your EMI.",
  },
  {
    question: "Can Celeste Abode shortlist the best areas near Siddharth Vihar?",
    answer:
      "Yes. Tell us where you work, your budget, and whether you need keys this year or can wait. We handle the RERA papers. You do not have to hunt listings yourself. We only take you to projects that match what you asked for.",
  },
];

const CTA_SIZER_LABELS = ["Properties in Ghaziabad", "Book a free consultation"] as const;

const CTA_SIZER =
  "invisible col-start-1 row-start-1 block h-0 max-h-0 overflow-hidden whitespace-nowrap px-5 py-2.5 text-sm font-medium font-poppins";

export function BestAreasBuyFlatNearSiddharthViharCtaPair({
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

export function BestAreasBuyFlatNearSiddharthViharContent() {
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
            <a href="#property-near" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Areas Near Siddharth Vihar Ghaziabad
            </a>
          </li>
          <li>
            <a href="#flats-near" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Buying a Flat Near Siddharth Vihar
            </a>
          </li>
          <li>
            <a href="#compare-table" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Siddharth Vihar and Nearby Areas Compared
            </a>
          </li>
          <li>
            <a href="#best-areas" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Best Areas to Buy a Flat Near Siddharth Vihar
            </a>
          </li>
          <li>
            <a href="#who-helps" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Flat Search Near Siddharth Vihar
            </a>
          </li>
          <li>
            <a href="#faq" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Flats Near Siddharth Vihar FAQs
            </a>
          </li>
        </ol>
      </nav>

      <section id="lead" className="scroll-mt-24 mb-12">
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Buyers who like Siddharth Vihar still ask a second question: where else nearby should I look? The surrounding
          belt is not one locality. It also includes NH-24, Indirapuram, Vasundhara, Vaishali, and Wave City.
        </p>
        <blockquote className="my-8 border-l-4 border-[#CBB27A] bg-gray-50 px-5 py-4 text-[15px] leading-relaxed text-gray-800 md:text-base">
          The best area near Siddharth Vihar is the one with a workable drive to your office in the morning.
          Indirapuram, Vasundhara, Vaishali, and Wave City each suit a different buyer.
        </blockquote>
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Start in Siddharth Vihar. Look at other areas only if you need a ready home, a lower EMI, or a different
          move-in date. Explore{" "}
          <Link href={PROPERTIES_GHZ} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
            properties in Ghaziabad
          </Link>{" "}
          or use this comparison before you book.
        </p>
      </section>

      <section id="property-near" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Areas Near Siddharth Vihar Ghaziabad
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            The comparison starts on the same highway. The Delhi-Meerut Expressway and NH-24 make this belt useful for
            people who work in Delhi, Noida Sector 62, or Meerut. Shaheed Sthal metro is a short drive from Siddharth
            Vihar. Namo Bharat has been running on the Delhi-Ghaziabad-Meerut line since February 2026. The areas
            below sit around this highway and this metro.
          </p>
          <p>
            First stop is Siddharth Vihar itself.{" "}
            <Link href={SG_NAKSHATRA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              SG Nakshatra
            </Link>{" "}
            is the 3 and 4 BHK we show first, from about ₹8,899 per sq ft plus PLC and GST.{" "}
            <Link href={AU_COSMOS} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              AU Cosmos Corner
            </Link>{" "}
            is also in Siddharth Vihar. Asking prices for Siddharth Vihar high-rise sit near ₹9,300 to ₹9,800 per sq
            ft. That is often lower than high-rise in Indirapuram.
          </p>
          <p>
            Next door on NH-24 is Indirapuram Extension.{" "}
            <Link href={PRESTIGE_CITY} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              The Prestige City
            </Link>{" "}
            is the large Prestige township. Buyers considering it should evaluate construction, possession, pricing and
            the township offering before making a decision.{" "}
            <Link href={KARYAN_NH24} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Karyan on NH-24
            </Link>{" "}
            has smaller flats on the same road as Siddharth Vihar. The morning drive to office differs by only a few
            minutes.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_1}
            alt="Property near Siddharth Vihar: high-rise district under construction in Ghaziabad"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Nearby options start on NH-24. Check the morning drive to office, then decide how far from Siddharth Vihar you need to look.
        </figcaption>
      </figure>

      <section id="flats-near" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Buying a Flat Near Siddharth Vihar
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Nearby flats come in two kinds. New towers on the highway, and ready floors in societies that are already
            lived in, a few kilometres away. Both are real options. Do not treat a new tower and a ready society as
            the same kind of home.
          </p>
          <p>
            Indirapuram is the ready area next door, about 2 to 4 km, often ten minutes by car. DPS, Shipra Mall, and
            chemist shops already sit in the lanes. Asking prices for high-rise are near ₹9,950 to ₹10,500 per sq ft.
            You pay more per sq ft because daily life is already built. That extra cost is fair if you need keys this
            year.
          </p>
          <p>
            Vasundhara is the quieter family area. Asking near ₹9,800 per sq ft.{" "}
            <Link href={FUSION_VASUNDHARA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Fusion Vasundhara
            </Link>{" "}
            and{" "}
            <Link href={PERIGON_VASUNDHARA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Perigon Vasundhara
            </Link>{" "}
            are the two listings we show when a buyer wants a ready society and still wants east Ghaziabad. Vaishali is
            the metro option. It is on the Blue Line. People who work in Delhi and Sector 62 already use it. Visit
            Vaishali if metro matters, and still visit Siddharth Vihar if you also want a new tower.
          </p>
          <p>
            Further on NH-24, Wave City is the township option.{" "}
            <Link href={ELIGO_WAVE} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Eligo Wave City
            </Link>{" "}
            and{" "}
            <Link href={GAUR_NYC} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Gaur NYC Residences
            </Link>{" "}
            sit there. Asking prices often sit near ₹8,000 per sq ft. You get a larger township, and you wait longer
            for the area to grow. You also drive more to office than you would from Siddharth Vihar.{" "}
            <Link href={FOREST_WALK} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Forest Walk Villa
            </Link>{" "}
            is the villa option on this side of Ghaziabad if a flat is not what you want.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_2}
            alt="Flats near Siddharth Vihar Ghaziabad on the expressway and metro corridor"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          New towers and ready societies sit on this highway. Treat them as different kinds of homes.
        </figcaption>
      </figure>

      <section id="compare-table" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Siddharth Vihar and Nearby Areas Compared
        </h2>
        <p className="mb-6 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Rates below are asking prices from property websites in 2026, not the full amount you will pay. Add parking,
          GST on under-construction flats, and check the possession date.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full min-w-[720px] text-left text-sm text-gray-700">
            <thead className="bg-[#0f1112] text-xs font-semibold uppercase tracking-wide text-white">
              <tr>
                <th className="px-4 py-3">Area</th>
                <th className="px-4 py-3">Why It Sits Near Siddharth Vihar</th>
                <th className="px-4 py-3">This Suits You If</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.area} className="border-t border-gray-200 odd:bg-white even:bg-gray-50/80">
                  <td className="px-4 py-3 align-top font-semibold text-gray-900">{row.area}</td>
                  <td className="px-4 py-3 align-top">{row.why}</td>
                  <td className="px-4 py-3 align-top">{row.buyIf}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="best-areas" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Best Areas to Buy a Flat Near Siddharth Vihar
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            The areas we compare around Siddharth Vihar are Siddharth Vihar itself, Indirapuram Extension, Indirapuram,
            Vasundhara, Vaishali, and Wave City. This list is not a ranking from best to worst. First check the drive
            to office and when you get keys. Then look at the builder.
          </p>
          <p>
            If you want to live on the expressway and can wait for a new tower, stay in Siddharth Vihar or Indirapuram
            Extension. If you need a chemist this month, choose Indirapuram. If you want a quieter ready society,
            choose Vasundhara. If metro is a must, choose Vaishali. If you want a large township and can wait longer,
            choose Wave City on the same NH-24.
          </p>
          <p>
            Crossings Republik sits further on this highway and often costs less, near ₹6,800 per sq ft on several 2026
            surveys. Raj Nagar Extension has many more flats near Guldhar Namo Bharat, often near ₹6,900 per sq ft.
            Both can work if your office is that way. They are not the first places we show when you search for flats
            nearby.
          </p>
          <p>
            We treat RERA as our job in every area. You do not have to hunt listings yourself. See{" "}
            <Link href={FLATS_GHZ} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              flats in Ghaziabad
            </Link>{" "}
            for the rest of the city.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_3}
            alt="Best areas near Siddharth Vihar: expressway, metro, and high-rise construction in Ghaziabad"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          These areas share this road. Pick the one that matches when you need to move in and what you can pay.
        </figcaption>
      </figure>

      <section id="who-helps" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Flat Search Near Siddharth Vihar
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Tell us where you work, your budget, and whether you need keys this year. We compare SG Nakshatra and The
            Prestige City with homes in Indirapuram, Vasundhara, or Wave City, then take you only to the projects that
            still match.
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
                Tell us where you work, your budget, and whether you want Siddharth Vihar or a nearby area. We will visit these places with you.
              </p>
            </div>
          </div>
          <div className="flex justify-center px-4 py-4 sm:px-5">
            <BestAreasBuyFlatNearSiddharthViharCtaPair direction="column" hero />
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 mb-14">
        <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Flats Near Siddharth Vihar FAQs
        </h2>
        <SobhaRivanaFaqAccordion items={bestAreasBuyFlatNearSiddharthViharFaqSchemaItems} />
      </section>
    </div>
  );
}
