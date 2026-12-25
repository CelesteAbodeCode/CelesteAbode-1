import Image from "next/image";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { SobhaRivanaFaqAccordion } from "./sobha-rivana-faq-accordion";

const CONSULT = "/request-a-free-consultation";
const PROPERTIES_GHZ = "/properties-in-ghaziabad";
const FLATS_GHZ = "/flats-in-ghaziabad";
const PRESTIGE_CITY = "/properties-in-ghaziabad/the-prestige-city-indirapuram-extension-nh24-ghaziabad";
const SG_NAKSHATRA = "/properties-in-ghaziabad/sg-nakshatra-siddharth-vihar-nh24-ghaziabad";
const AU_COSMOS = "/properties-in-ghaziabad/au-cosmos-corner-siddharth-vihar-ghaziabad";
const KARYAN_NH24 = "/properties-in-ghaziabad/karyan-nh24-ghaziabad";

const VISUAL_1 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/PRESTIGE%20CITY%20BLOG/prestigeblog1.webp";

const VISUAL_2 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/blog_siddarthvihar_connectivity/siddarthvihar_3.webp";

const VISUAL_3 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/PRESTIGE%20CITY%20BLOG/prestigeblog2.webp";

const COMPARE_ROWS: { point: string; helps: string; wait: string }[] = [
  {
    point: "What you are buying",
    helps:
      "Prestige Group's first large NCR township on NH-24. About 62.5 acres as marketed. 2, 3 and 4 BHK, plus larger family and penthouse plans. A full township, not a one-tower fill-in.",
    wait:
      "You would be booking while the township is still under construction. Handover is a few years out, as marketed around late 2029. Confirm the current possession date before you treat it as a home you can move into soon.",
  },
  {
    point: "Who it fits",
    helps:
      "Buyers who want a Prestige address on the Siddharth Vihar / NH-24 corridor and can wait for construction. Families looking at 3 or 4 BHK in a large new township.",
    wait:
      "If you need keys this year, we also show ready Ghaziabad stock. Prestige is a longer timeline, not a ready society.",
  },
  {
    point: "Location and timeline",
    helps:
      "NH-24, the Delhi-Meerut Expressway, Namo Bharat since February 2026, and a national builder entering NCR at this scale. Use these as location facts, not as a forecast of price growth.",
    wait:
      "A later buyer may value a Prestige township on a busy highway. That is not guaranteed. Judge the project on commute, total cost and possession, not on expected appreciation.",
  },
  {
    point: "Price",
    helps:
      "2 BHK is the entry size on many lists. 3 BHK is the plan most families walk. We price the actual tower and floor so your EMI matches the unit, not a portal average.",
    wait:
      "Add GST, parking, and PLC to the brochure line. Stamp duty hits at registry. That is normal for a new township, not a catch.",
  },
  {
    point: "Same highway",
    helps:
      "The Prestige City sits on the NH-24 growth stretch buyers already search as Siddharth Vihar. SG Nakshatra, AU Cosmos Corner, and Karyan sit on the same road if you want a second compare.",
    wait:
      "Drive from The Prestige City to office at peak hour. The commute is a strength of this belt. Do it once so you know it is real.",
  },
];

export const prestigeCitySiddharthViharHomebuyers2026FaqSchemaItems: {
  question: string;
  answer: string;
}[] = [
  {
    question: "Is The Prestige City in Siddharth Vihar?",
    answer:
      "Yes in the way buyers mean it. The Prestige City sits on the NH-24 stretch people already search as Siddharth Vihar, with the listing at Indirapuram Extension. Same growth road. What you are buying is a Prestige township on that highway.",
  },
  {
    question: "Is The Prestige City the right choice for homebuyers in 2026?",
    answer:
      "It can be a fit if you want a Prestige township on NH-24 and can wait through construction. If you need keys this year, we show ready Ghaziabad homes as well. Judge it on possession, total cost and commute, not on a promised return.",
  },
  {
    question: "Is The Prestige City good for ROI?",
    answer:
      "Returns are never guaranteed. The project is a large Prestige township on NH-24, with Namo Bharat already running. That can matter to buyers with a longer horizon, but it is not a forecast. Compare possession, total cost and the actual unit before you treat it as an investment.",
  },
  {
    question: "What configurations does The Prestige City offer?",
    answer:
      "As marketed: 2, 3 and 4 BHK, with larger home-office and penthouse plans. Compact 2 BHK starts around 1,300 sq ft on public lists. Family 3 and 4 BHK is what most buyers walk. We take you through the actual plan.",
  },
  {
    question: "What is the price of The Prestige City in 2026?",
    answer:
      "Quotes move by tower, floor, and phase. We price the unit you will own and add GST, parking, and PLC so the EMI is real. That is how you protect the longer-run return, not by chasing the lowest line on a portal.",
  },
  {
    question: "When is possession at The Prestige City?",
    answer:
      "The township is under construction. Marketed handover has sat around late 2029. That wait is the early-entry window. We read the current possession file with you before you book.",
  },
  {
    question: "How does The Prestige City compare with SG Nakshatra?",
    answer:
      "Both sit on NH-24. The Prestige City is the large Prestige township. SG Nakshatra is a Siddharth Vihar 3 and 4 BHK high-rise, pre-launch from about ₹8,899 per sq ft plus PLC and GST. Many buyers tour both. Prestige is the township play. Nakshatra is the compact high-rise on the same road.",
  },
  {
    question: "Is The Prestige City RERA registered?",
    answer:
      "Celeste Abode handles the RERA file for the tower and phase you are buying. You do not chase a portal. We match the registration to the inventory so the long hold starts clean.",
  },
];

const CTA_SIZER_LABELS = ["Properties in Ghaziabad", "Book a free consultation"] as const;

const CTA_SIZER =
  "invisible col-start-1 row-start-1 block h-0 max-h-0 overflow-hidden whitespace-nowrap px-5 py-2.5 text-sm font-medium font-poppins";

export function PrestigeCitySiddharthViharHomebuyers2026CtaPair({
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

export function PrestigeCitySiddharthViharHomebuyers2026Content() {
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
            <a href="#prestige-siddharth" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              The Prestige City Siddharth Vihar
            </a>
          </li>
          <li>
            <a href="#prestige-ghaziabad" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              The Prestige City Ghaziabad
            </a>
          </li>
          <li>
            <a href="#compare-table" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              What to Check Before Booking The Prestige City
            </a>
          </li>
          <li>
            <a href="#right-choice-2026" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Is The Prestige City Siddharth Vihar Right in 2026
            </a>
          </li>
          <li>
            <a href="#who-helps" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Buying at The Prestige City Siddharth Vihar
            </a>
          </li>
          <li>
            <a href="#faq" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              The Prestige City Siddharth Vihar FAQs
            </a>
          </li>
        </ol>
      </nav>

      <section id="lead" className="scroll-mt-24 mb-12">
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Buyers looking at The Prestige City often want a Prestige home on NH-24 and need to know whether the project
          fits their commute, budget and move-in date.
        </p>
        <blockquote className="my-8 border-l-4 border-[#CBB27A] bg-gray-50 px-5 py-4 text-[15px] leading-relaxed text-gray-800 md:text-base">
          The Prestige City is a large township on NH-24. Buyers considering it should evaluate construction and
          possession, location, pricing and the overall township offering before making a decision.
        </blockquote>
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          It can be a fit if you want a Prestige township on the Siddharth Vihar / NH-24 corridor and can wait through
          construction. That wait is a possession timeline, not a guaranteed return. Start from{" "}
          <Link href={PRESTIGE_CITY} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
            The Prestige City
          </Link>
          . We will walk the plan, the payment, and the papers with you.
        </p>
      </section>

      <section id="prestige-siddharth" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          The Prestige City Siddharth Vihar
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            The Prestige City Siddharth Vihar is how buyers name this project, and they are not wrong about the
            stretch. It sits on NH-24, the same growth corridor as Siddharth Vihar, with the listing at Indirapuram
            Extension. You get a Prestige Group township on the highway Delhi, Ghaziabad, and Noida commuters already
            use.
          </p>
          <p>
            Prestige is a national builder. This is their first housing of this scale in Delhi NCR. The site is about
            62.5 acres as marketed. Plans run 2, 3 and 4 BHK, with larger home-office and penthouse options. Compact 2
            BHK starts around 1,300 sq ft on public lists. Family 3 and 4 BHK is the size most people actually walk.
            That mix is why families and buyers who can wait through construction shortlist it.
          </p>
          <p>
            The same highway also has{" "}
            <Link href={SG_NAKSHATRA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              SG Nakshatra
            </Link>{" "}
            and{" "}
            <Link href={AU_COSMOS} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              AU Cosmos Corner
            </Link>
            .             Those are useful compares. Prestige is the larger township: more land, more plans, and a brand that did not
            previously have this scale in NCR. Tour Prestige first if that is the home you want.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_1}
            alt="The Prestige City gate on NH-24 Ghaziabad, towers under construction along the Siddharth Vihar corridor"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Prestige Group on NH-24. A full township on the Siddharth Vihar corridor, still under construction.
        </figcaption>
      </figure>

      <section id="prestige-ghaziabad" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          The Prestige City Ghaziabad
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            The Prestige City Ghaziabad is an east Ghaziabad buy on NH-24. That is a real commute into Delhi, Meerut,
            and Noida. Drive from the project to office at 9 a.m. once. Most buyers who already use this road like what they see.
          </p>
          <p>
            You are buying a new township, not a 15-year-old society. That is the upside. Fresh plans, club and open
            space at township scale, and a builder with a long track record outside NCR. Daily life will grow in as
            the towers finish. That is how every large new address in this city has worked.
          </p>
          <p>
            Namo Bharat has been running on the Delhi-Ghaziabad-Meerut line since February 2026. Shaheed Sthal metro is
            the Red Line people use from this side, with a short road hop. Put that next to NH-24 and you have a
            corridor that more of NCR already uses. Time the commute from the project before you treat that as a reason to book.
          </p>
          <p>
            See{" "}
            <Link href={PROPERTIES_GHZ} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Properties in Ghaziabad
            </Link>{" "}
            and{" "}
            <Link href={FLATS_GHZ} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              flats in Ghaziabad
            </Link>{" "}
            for the rest of the city.{" "}
            <Link href={KARYAN_NH24} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Karyan on NH-24
            </Link>{" "}
            is a useful second look if you want a smaller plan on the same highway. Prestige stays the township
            shortlist.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_2}
            alt="NH-24 Ghaziabad commute around The Prestige City and Siddharth Vihar"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          NH-24, Namo Bharat, and a Prestige township. Time the commute once from the project you are considering.
        </figcaption>
      </figure>

      <section id="compare-table" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          What to Check Before Booking The Prestige City
        </h2>
        <p className="mb-6 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Use this as a 2026 homebuyer sheet. The wait is a construction timeline. Confirm it before you book.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full min-w-[640px] text-left text-sm text-gray-700">
            <thead className="bg-[#0f1112] text-xs font-semibold uppercase tracking-wide text-white">
              <tr>
                <th className="px-4 py-3">Point</th>
                <th className="px-4 py-3">What Helps</th>
                <th className="px-4 py-3">What To Check</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.point} className="border-t border-gray-200 odd:bg-white even:bg-gray-50/80">
                  <td className="px-4 py-3 align-top font-semibold text-gray-900">{row.point}</td>
                  <td className="px-4 py-3 align-top">{row.helps}</td>
                  <td className="px-4 py-3 align-top">{row.wait}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="right-choice-2026" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Is The Prestige City Siddharth Vihar Right in 2026
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            It can be, if you want a Prestige address on NH-24 and can wait through construction. Prestige did not have
            this NCR footprint before. You get scale, a highway commute, and a builder known from other cities. None of
            that is a promise that prices will rise.
          </p>
          <p>
            You would book while towers are still going up. You pay GST like any under-construction home. You take keys
            when the file says you take keys. Compare the actual unit, the possession date, and the total cost. Do not
            book on the idea that a later buyer will automatically pay more.
          </p>
          <p>
            It can also work as a home. 3 and 4 BHK plans, a large site, and a builder used to delivering townships. If
            you need keys this calendar year, we will show ready Ghaziabad inventory in the same conversation.
          </p>
          <p>
            We treat RERA as our job. We read the registration for the phase and tower you are actually buying. You do
            not get sent to a government portal to figure it out. Clean papers are how a long hold should start.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_3}
            alt="The Prestige City Siddharth Vihar: Prestige township on NH-24 Ghaziabad"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Check construction progress, possession, and total cost before you book a Prestige township on NH-24.
        </figcaption>
      </figure>

      <section id="who-helps" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Buying at The Prestige City Siddharth Vihar
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Tell us the commute, the budget, and when you need keys. We walk the plans, the payment, and the RERA file
            for The Prestige City, then take you to the site if it still matches.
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
                Tell us office, budget, and 2, 3 or 4 BHK. We will take you through The Prestige City on NH-24.
              </p>
            </div>
          </div>
          <div className="flex justify-center px-4 py-4 sm:px-5">
            <PrestigeCitySiddharthViharHomebuyers2026CtaPair direction="column" hero />
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 mb-14">
        <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          The Prestige City Siddharth Vihar FAQs
        </h2>
        <SobhaRivanaFaqAccordion items={prestigeCitySiddharthViharHomebuyers2026FaqSchemaItems} />
      </section>
    </div>
  );
}
