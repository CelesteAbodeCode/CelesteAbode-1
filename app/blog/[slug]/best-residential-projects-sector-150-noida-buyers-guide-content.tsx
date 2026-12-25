import Image from "next/image";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { SobhaRivanaFaqAccordion } from "./sobha-rivana-faq-accordion";

const CONSULT = "/request-a-free-consultation";
const PROPERTIES_NOIDA = "/properties-in-noida";
const FLATS_NOIDA = "/flats-for-sale-in-noida";
const PROPERTIES_GN = "/properties-in-greater-noida";
const FLATS_GN = "/flats-for-sale-in-greater-noida";
const YE = "/properties-in-yamuna-expressway";
const ACE_SECTOR_150 = "/properties-in-noida/ace-sector-150-noida";
const PRATEEK_SECTOR_150 = "/properties-in-noida/prateek-sector-150-noida";
const PRATEEK_CANARY = "/properties-in-noida/prateek-canary-sector-150-noida";
const PRESTIGE_SECTOR_150 = "/properties-in-noida/prestige-sector-150-noida";
const TRUMP_TOWERS = "/properties-in-noida/trump-towers-noida";
const ELIE_SAAB = "/properties-in-noida/smart-world-elie-saab-residencies";
const LE_COURTYARD = "/properties-in-noida/smart-world-le-courtyard";
const IVORY_COUNTY = "/properties-in-noida/ivory-county";
const JACOB_AND_CO = "/properties-in-noida/jacob-and-co";
const SOBHA_RIVANA = "/properties-in-greater-noida-west/sobha-rivana";
const GODREJ_GBC = "/properties-in-greater-noida/godrej-global-business-city-greater-noida";
const GODREJ_MAJESTY = "/properties-in-greater-noida-west/godrej-majesty";
const PANCHSHEEL_G2 = "/properties-in-greater-noida-west/panchsheel-greens-ii";
const IRISH_ETA = "/properties-in-greater-noida/irish-eta-1-greater-noida";
const ACE_VERDE = "/properties-in-yamuna-expressway/ace-verde-sector-22a-yamuna-expressway";
const ACE_TERRA = "/properties-in-yamuna-expressway/ace-terra-sector-22d-yeida";

const ARTICLE_FOLDER =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/Blogs%3A%20Best%20Residential%20Projects%20in%20Sector%20150%20Noida";

const VISUAL_1 = `${ARTICLE_FOLDER}/Best%20Residential%20Projects%20in%20Sector%20150%20Noida_1.webp`;
const VISUAL_2 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/BLOG%3A%20Reasons%20to%20Invest%20in%20Sector%20150%20Noida/Reasons%20to%20Invest%20in%20Sector%20150%20Noida%20Real_2.webp";
const VISUAL_3 = `${ARTICLE_FOLDER}/Best%20Residential%20Projects%20in%20Sector%20150%20Noida_3.webp`;

const COMPARE_ROWS: { project: string; why: string; buyIf: string }[] = [
  {
    project: "Prateek Sector 150 Noida",
    why: "Inside Sector 150. Prateek pre-launch. 3 and 4 BHK with servant room. From about ₹16,500 per sq ft. Booking amount ₹10 lakh.",
    buyIf: "You want the new Prateek pre-launch on this Expressway. We help you with the papers as the official name and RERA come through.",
  },
  {
    project: "Ace Sector 150 Noida",
    why: "Inside Sector 150. ACE pre-launch. About 15 acres, 11 towers, 3, 4 and 4.5 BHK. From about ₹16,995 per sq ft.",
    buyIf: "You want the ACE pre-launch in Sector 150. Booking is open.",
  },
  {
    project: "Prestige Sector 150 Noida",
    why: "Inside Sector 150. Prestige Group pre-launch. 2, 3 and 4 BHK from about 1,300 to 3,250 sq ft. Expected from about ₹18,500 per sq ft.",
    buyIf: "You want the Prestige pre-launch on this Expressway. Name and RERA are awaited.",
  },
  {
    project: "Prateek Canary",
    why: "Inside Sector 150. Also by Prateek. Already launched. Faces the golf course. 3 BHK Elite from about ₹2.89 Cr. Possession around October 2027.",
    buyIf: "You want a Prateek project in Sector 150 facing the golf course, with possession around 2027.",
  },
  {
    project: "Smart World Elie Saab Residencies",
    why: "Sector 98 on the Noida Expressway. 3 and 4 BHK. Fewer flats on each floor.",
    buyIf: "You want a Smart World project on this highway, with Sector 98 as the address.",
  },
  {
    project: "Trump Towers Noida",
    why: "Sector 94, near the Noida-Delhi border. Large 4 and 5 BHK.",
    buyIf: "You want a large high-end project close to the Delhi side of Noida.",
  },
  {
    project: "Ivory County",
    why: "On the Noida Expressway. A different price band from the new Sector 150 launches.",
    buyIf: "You want an Expressway address in Noida at a different price band.",
  },
  {
    project: "Smart World Le Courtyard",
    why: "Another Smart World project on the Noida side of this highway. Different layout from Elie Saab.",
    buyIf: "You like Smart World and want to see a second Noida project on the same visit.",
  },
  {
    project: "M3M Jacob & Co",
    why: "On the Noida Expressway. Large luxury towers.",
    buyIf: "You want a large luxury tower on this highway.",
  },
];

export const bestResidentialProjectsSector150FaqSchemaItems: {
  question: string;
  answer: string;
}[] = [
  {
    question: "Which are the best residential projects in Sector 150 Noida in 2026?",
    answer:
      "The best residential projects in Sector 150 Noida in 2026 are Prateek Sector 150 Noida, Ace Sector 150 Noida, Prestige Sector 150 Noida, and Prateek Canary. Prateek Sector 150 is the Prateek pre-launch, with 3 and 4 BHK from about ₹16,500 per sq ft. Ace Sector 150 is the ACE pre-launch, with 3, 4 and 4.5 BHK from about ₹16,995 per sq ft. Prestige Sector 150 is the Prestige Group pre-launch, with 2, 3 and 4 BHK expected from about ₹18,500 per sq ft. Prateek Canary is also by Prateek. It faces the golf course, with 3 BHK Elite from about ₹2.89 Cr and possession around October 2027.",
  },
  {
    question: "Is Sector 150 a good place to buy flats in Noida?",
    answer:
      "Yes, Sector 150 is a good place to buy flats in Noida in 2026. It sits on the Noida-Greater Noida Expressway, with Aqua Line metro at Sector 148 about 3 to 4 km away, more open space than central Noida, and a drive of about 35 to 46 km to Noida International Airport at Jewar. Projects here include Prateek Sector 150 Noida, Ace Sector 150 Noida, Prestige Sector 150 Noida, and Prateek Canary.",
  },
  {
    question: "What else is there on the Noida Expressway besides Sector 150?",
    answer:
      "Besides Sector 150, flats in Noida on the Noida Expressway include Smart World Elie Saab Residencies in Sector 98, Trump Towers Noida in Sector 94, Ivory County, Smart World Le Courtyard, and M3M Jacob & Co. These are Noida addresses on the same highway. The residential projects inside Sector 150 are Prateek Sector 150 Noida, Ace Sector 150 Noida, Prestige Sector 150 Noida, and Prateek Canary.",
  },
  {
    question: "What is the price of projects in Sector 150 Noida?",
    answer:
      "The price of projects in Sector 150 Noida in 2026 is about ₹12,000 to ₹15,000 per sq ft before parking and extra floor charges. Prateek Sector 150 Noida, the Prateek pre-launch, starts from about ₹16,500 per sq ft. Ace Sector 150 Noida, the ACE pre-launch, starts from about ₹16,995 per sq ft. Prestige Sector 150 Noida, the Prestige Group pre-launch, is expected from about ₹18,500 per sq ft. Prateek Canary 3 BHK Elite, also by Prateek, starts from about ₹2.89 Cr. Under-construction projects add 5 percent GST.",
  },
  {
    question: "Should I buy in Sector 150 or look at properties in Greater Noida?",
    answer:
      "Buy in Sector 150 if you want a Noida Expressway address and a new premium tower such as Prateek Sector 150, Ace Sector 150, Prestige Sector 150, or Prateek Canary. Look at properties in Greater Noida if you work on that side of the Expressway. Strong Greater Noida options include Sobha Rivana, Godrej Majesty, Godrej Global Business City, Panchsheel Greens 2, and Irish ETA-1.",
  },
  {
    question: "Is Prateek Canary the same as Prateek Sector 150 Noida?",
    answer:
      "No. Prateek Canary and Prateek Sector 150 Noida are two different Prateek projects in Sector 150. Prateek Sector 150 is the Prateek pre-launch, with 3 and 4 BHK from about ₹16,500 per sq ft. Prateek Canary is already launched, faces the golf course, and has 3 BHK Elite from about ₹2.89 Cr, with possession around October 2027.",
  },
  {
    question: "How close is Sector 150 to Jewar Airport and Greater Noida?",
    answer:
      "Sector 150 is about 35 to 46 km from Noida International Airport at Jewar, often 40 to 45 minutes off-peak on the Yamuna Expressway. Greater Noida is the next stretch on the same Noida-Greater Noida Expressway. Commercial flights at Jewar started in June 2026. Sector 148 Aqua Line metro is about 3 to 4 km from Sector 150.",
  },
  {
    question: "Can Celeste Abode compare Sector 150, Noida Expressway, and Greater Noida together?",
    answer:
      "Yes, Celeste Abode can compare Sector 150, the Noida Expressway, and Greater Noida on one visit plan. Buyers share office location, budget, and move-in date. Celeste Abode then shows matching projects such as Prateek Sector 150, Ace Sector 150, Prestige Sector 150, Prateek Canary, Smart World Elie Saab, Trump Towers Noida, and Sobha Rivana, and handles RERA papers with the buyer.",
  },
];

const CTA_SIZER_LABELS = ["Properties in Noida", "Book a free consultation"] as const;

const CTA_SIZER =
  "invisible col-start-1 row-start-1 block h-0 max-h-0 overflow-hidden whitespace-nowrap px-5 py-2.5 text-sm font-medium font-poppins";

export function BestResidentialProjectsSector150CtaPair({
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
      {renderCell(PROPERTIES_NOIDA, "Properties in Noida", "primary")}
      {renderCell(CONSULT, "Book a free consultation", "secondary")}
    </div>
  );
}

export function BestResidentialProjectsSector150Content() {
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
            <a href="#best-projects" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Best Residential Projects in Sector 150 Noida
            </a>
          </li>
          <li>
            <a href="#flats-noida" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Flats in Noida Near Sector 150
            </a>
          </li>
          <li>
            <a href="#compare-table" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Sector 150 Noida Projects Compared
            </a>
          </li>
          <li>
            <a href="#greater-noida" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Properties in Greater Noida
            </a>
          </li>
          <li>
            <a href="#who-helps" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Choosing a Sector 150 Noida Project
            </a>
          </li>
          <li>
            <a href="#faq" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Sector 150 Noida Projects FAQs
            </a>
          </li>
        </ol>
      </nav>

      <section id="lead" className="scroll-mt-24 mb-12">
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Sector 150 sits on the Noida Expressway, with open space, a quieter stretch of road, and a clear run toward
          Greater Noida and Jewar. Inside the sector we currently have four residential projects. The same highway also
          has strong Noida projects in Sector 98 and Sector 94. This guide walks you through all of them, then Greater Noida
          if that side of the road suits your office.
        </p>
        <blockquote className="my-8 border-l-4 border-[#CBB27A] bg-gray-50 px-5 py-4 text-[15px] leading-relaxed text-gray-800 md:text-base">
          A good project here is one you can reach on a weekday, pay for each month after parking and GST, and move into on
          a date that works for your family.
        </blockquote>
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Start from{" "}
          <Link href={PROPERTIES_NOIDA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
            Properties in Noida
          </Link>
          . If you also work toward Greater Noida, we open{" "}
          <Link href={PROPERTIES_GN} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
            Properties in Greater Noida
          </Link>{" "}
          on the same day.
        </p>
      </section>

      <section id="best-projects" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Best Residential Projects in Sector 150 Noida
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            If you are buying in Sector 150 this year, start with four projects we take people to see.{" "}
            <Link href={PRATEEK_SECTOR_150} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Prateek Sector 150 Noida
            </Link>{" "}
            is the Prateek pre-launch. It has 3 and 4 BHK with a servant room, from about ₹16,500 per sq ft. The booking
            amount is ₹10 lakh.{" "}
            <Link href={ACE_SECTOR_150} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Ace Sector 150 Noida
            </Link>{" "}
            is the ACE pre-launch. It has 3, 4 and 4.5 BHK from about ₹16,995 per sq ft.{" "}
            <Link href={PRESTIGE_SECTOR_150} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Prestige Sector 150 Noida
            </Link>{" "}
            is the Prestige Group pre-launch. It has 2, 3 and 4 BHK, expected from about ₹18,500 per sq ft.{" "}
            <Link href={PRATEEK_CANARY} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Prateek Canary
            </Link>{" "}
            is also by Prateek. It is already further along. It faces the golf course. 3 BHK Elite starts from about
            ₹2.89 Cr. Possession is around October 2027. Those are the best residential projects in Sector 150 Noida we
            work with right now.
          </p>
          <p>
            Sector 150 sits on the Noida-Greater Noida Expressway. Aqua Line metro at Sector 148 is about 3 to 4 km.
            Jewar Airport is about 35 to 46 km on the Yamuna Expressway. Off-peak, many people do that drive in 40 to 45
            minutes. Commercial flights started in June 2026. We are happy to time the drive with you from the project you
            like.
          </p>
          <p>
            Asking prices in Sector 150 often sit near ₹12,000 to ₹15,000 per sq ft before extras. New launches quote a
            little higher. Put Prateek Sector 150, Ace Sector 150, Prestige Sector 150, and Prateek Canary on one visit. Then add the other Noida Expressway projects if you
            want a different size, a different sector, or a different builder on the same road.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_1}
            alt="Sector 150 on the Noida Expressway"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          A quieter stretch of the Noida Expressway. Open space, a clear run toward Greater Noida, and new towers coming up in Sector 150.
        </figcaption>
      </figure>

      <section id="flats-noida" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Flats in Noida Near Sector 150
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            This highway has more than Sector 150. For flats in Noida on the Expressway we also take buyers to Sector 98
            and Sector 94.{" "}
            <Link href={ELIE_SAAB} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Smart World Elie Saab Residencies
            </Link>{" "}
            in Sector 98 is a 3 and 4 BHK project on this highway.{" "}
            <Link href={TRUMP_TOWERS} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Trump Towers Noida
            </Link>{" "}
            in Sector 94 is a 4 and 5 BHK project near the Noida-Delhi border.{" "}
            <Link href={IVORY_COUNTY} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Ivory County
            </Link>{" "}
            is a strong Expressway option if you want a different price band on the same road.{" "}
            <Link href={LE_COURTYARD} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Smart World Le Courtyard
            </Link>{" "}
            is the second Smart World project we show on the Noida side.{" "}
            <Link href={JACOB_AND_CO} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              M3M Jacob &amp; Co
            </Link>{" "}
            is the large luxury tower if you want more scale than a Sector 150 3 BHK.
          </p>
          <p>
            Prateek Sector 150 is the Prateek pre-launch. We stay with you on the papers as the official name and RERA
            come through. Ace Sector 150 is the ACE pre-launch. Prestige Sector 150 is the Prestige Group pre-launch.
            Prateek Canary is the other Prateek in Sector 150. It faces the golf course, with possession around October
            2027.
          </p>
          <p>
            GST on a typical new 3 or 4 BHK is 5 percent. A ready flat after a completion certificate does not carry GST.
            We add parking and extra floor charges when we work out the monthly number with you. See the current Noida
            projects on{" "}
            <Link href={PROPERTIES_NOIDA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Properties in Noida
            </Link>
            . For ready flats outside this highway, see{" "}
            <Link href={FLATS_NOIDA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              flats for sale in Noida
            </Link>
            .
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_2}
            alt="Projects along the Noida Expressway"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Sector 150, Sector 98 and Sector 94 sit on the same highway. You can see more than one of them on a single visit.
        </figcaption>
      </figure>

      <section id="compare-table" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Sector 150 Noida Projects Compared
        </h2>
        <p className="mb-6 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          The first four rows are Sector 150. The rest are other Noida Expressway projects we take buyers to see. Rates
          are published 2026 prices. On a visit we add parking, GST on under-construction, and the possession date so the
          full picture is clear.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full min-w-[720px] text-left text-sm text-gray-700">
            <thead className="bg-[#0f1112] text-xs font-semibold uppercase tracking-wide text-white">
              <tr>
                <th className="px-4 py-3">Project</th>
                <th className="px-4 py-3">Where It Sits</th>
                <th className="px-4 py-3">This Fits You If</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.project} className="border-t border-gray-200 odd:bg-white even:bg-gray-50/80">
                  <td className="px-4 py-3 align-top font-semibold text-gray-900">{row.project}</td>
                  <td className="px-4 py-3 align-top">{row.why}</td>
                  <td className="px-4 py-3 align-top">{row.buyIf}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="greater-noida" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Properties in Greater Noida
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            If you work toward Greater Noida, properties in Greater Noida are a natural next stop on the same Expressway.{" "}
            <Link href={SOBHA_RIVANA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Sobha Rivana
            </Link>{" "}
            in Greater Noida West is the Sobha we show first.{" "}
            <Link href={GODREJ_MAJESTY} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Godrej Majesty
            </Link>{" "}
            is the other Godrej on that side.{" "}
            <Link href={GODREJ_GBC} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Godrej Global Business City
            </Link>{" "}
            in DMIC Greater Noida is the Godrej we show from about ₹1.35 Cr booking amount, for buyers who can plan a few
            years ahead.{" "}
            <Link href={PANCHSHEEL_G2} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Panchsheel Greens 2
            </Link>{" "}
            and{" "}
            <Link href={IRISH_ETA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Irish ETA-1
            </Link>{" "}
            are Greater Noida societies that are already further along.
          </p>
          <p>
            Greater Noida has its own builders, its own morning drive, and its own set of projects. See{" "}
            <Link href={FLATS_GN} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              flats for sale in Greater Noida
            </Link>{" "}
            if that side of the Expressway is where you work. Stay with Sector 150 if Noida offices and this highway are
            your daily commute.
          </p>
          <p>
            If Jewar Airport matters to you,{" "}
            <Link href={ACE_VERDE} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Ace Verde
            </Link>{" "}
            and{" "}
            <Link href={ACE_TERRA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Ace Terra
            </Link>{" "}
            sit on the Yamuna Expressway side. That belt is on{" "}
            <Link href={YE} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Properties in Yamuna Expressway
            </Link>
            . RERA and papers are handled with you on every side.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_3}
            alt="Greater Noida on the same Expressway"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Same Expressway, a different morning. Greater Noida is a natural next visit if that is where you work.
        </figcaption>
      </figure>

      <section id="who-helps" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Choosing a Sector 150 Noida Project
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            You tell us where you work, your budget, and when you want to move. We put Prateek Sector 150, Ace Sector
            150, Prestige Sector 150, and Prateek Canary next to Elie Saab, Trump Towers, Ivory County, or Sobha Rivana if that still helps.
            Then we take you to the projects that fit, and we stay with you on the papers.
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
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#CBB27A]">Ready to visit?</p>
              <p className="mt-1 text-sm leading-snug text-white/70">
                Share your office and budget. We will set up Sector 150 and the Noida Expressway projects that fit.
              </p>
            </div>
          </div>
          <div className="flex justify-center px-4 py-4 sm:px-5">
            <BestResidentialProjectsSector150CtaPair direction="column" hero />
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 mb-14">
        <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Sector 150 Noida Projects FAQs
        </h2>
        <SobhaRivanaFaqAccordion items={bestResidentialProjectsSector150FaqSchemaItems} />
      </section>
    </div>
  );
}
