import Image from "next/image";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { SobhaRivanaFaqAccordion } from "./sobha-rivana-faq-accordion";

const CONSULT = "/request-a-free-consultation";
const PROPERTIES_NOIDA = "/properties-in-noida";
const FLATS_NOIDA = "/flats-for-sale-in-noida";
const PROPERTIES_GN = "/properties-in-greater-noida";
const FLATS_GN = "/flats-for-sale-in-greater-noida";
const PROPERTIES_YE = "/properties-in-yamuna-expressway";
const PRATEEK_SECTOR_150 = "/properties-in-noida/prateek-sector-150-noida";
const ACE_SECTOR_150 = "/properties-in-noida/ace-sector-150-noida";
const PRESTIGE_SECTOR_150 = "/properties-in-noida/prestige-sector-150-noida";
const PRATEEK_CANARY = "/properties-in-noida/prateek-canary-sector-150-noida";
const SMART_WORLD_ELIE_SAAB = "/properties-in-noida/smart-world-elie-saab-residencies";
const TRUMP_TOWERS_NOIDA = "/properties-in-noida/trump-towers-noida";
const IVORY_COUNTY = "/properties-in-noida/ivory-county";
const SMART_WORLD_LE_COURTYARD = "/properties-in-noida/smart-world-le-courtyard";
const JACOB_AND_CO = "/properties-in-noida/jacob-and-co";
const SOBHA_RIVANA = "/properties-in-greater-noida/sobha-rivana";
const GODREJ_MAJESTY = "/properties-in-greater-noida/godrej-majesty";
const GODREJ_GBC = "/properties-in-greater-noida/godrej-global-business-city-greater-noida";
const PANCHSHEEL_GREENS_2 = "/properties-in-greater-noida/panchsheel-greens-ii";
const IRISH_ETA_1 = "/properties-in-greater-noida/irish-eta-1-greater-noida";
const ACE_VERDE = "/properties-in-yamuna-expressway/ace-verde-sector-22a-yamuna-expressway";
const ACE_TERRA = "/properties-in-yamuna-expressway/ace-terra-sector-22d-yeida";

const ARTICLE_FOLDER =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/Blogs%3A%20Best%20Residential%20Projects%20in%20Sector%20150%20Noida";
const VISUAL_1 = `${ARTICLE_FOLDER}/Best%20Residential%20Projects%20in%20Sector%20150%20Noida_1.webp`;
const VISUAL_2 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/BLOG%3A%20Reasons%20to%20Invest%20in%20Sector%20150%20Noida/Reasons%20to%20Invest%20in%20Sector%20150%20Noida%20Real_2.webp";
const VISUAL_3 = `${ARTICLE_FOLDER}/Best%20Residential%20Projects%20in%20Sector%20150%20Noida_3.webp`;

const LINK = "font-medium text-[#8a7340] underline-offset-2 hover:underline";

const PRICE_ROWS: { project: string; quote: string; note: string }[] = [
  {
    project: "Prateek Sector 150 Noida",
    quote: "From about ₹16,500 per sq ft. Booking amount ₹10 lakh.",
    note: "Prateek pre-launch in Sector 150. Name and RERA still awaited.",
  },
  {
    project: "Ace Sector 150 Noida",
    quote: "From about ₹16,995 per sq ft.",
    note: "ACE pre-launch in Sector 150. About 15 acres, 11 towers, 3, 4 and 4.5 BHK.",
  },
  {
    project: "Prestige Sector 150 Noida",
    quote: "Expected from about ₹18,500 per sq ft.",
    note: "Prestige Group pre-launch in Sector 150. 2, 3 and 4 BHK, about 1,300 to 3,250 sq ft. Name and RERA awaited.",
  },
  {
    project: "Prateek Canary",
    quote: "3 BHK Elite from about ₹2.89 Cr.",
    note: "Also by Prateek, in Sector 150. Faces the golf course. Possession around October 2027.",
  },
];

export const sector150NoidaPropertyPriceTrends2026FaqSchemaItems: {
  question: string;
  answer: string;
}[] = [
  {
    question: "What are Sector 150 Noida property price trends in 2026?",
    answer:
      "Sector 150 Noida property price trends in 2026 sit in two bands. Asking prices for this location often sit near ₹12,000 to ₹15,000 per sq ft. New launches quote higher. Prateek Sector 150 Noida starts from about ₹16,500 per sq ft. Ace Sector 150 Noida starts from about ₹16,995 per sq ft. Prestige Sector 150 Noida is expected from about ₹18,500 per sq ft. Prateek Canary 3 BHK Elite starts from about ₹2.89 Cr. Floor, view, parking, and GST change the number you actually pay.",
  },
  {
    question: "Where is Sector 150 Noida and how is the location?",
    answer:
      "Sector 150 Noida is on the Noida-Greater Noida Expressway, planned as a sports-city belt with more open space than central Noida. Aqua Line metro at Sector 148 is about 3 to 4 km away. Noida International Airport at Jewar is about 35 to 46 km on the Yamuna Expressway. Off-peak, many people do that drive in 40 to 45 minutes. Greater Noida is the next stretch on the same Expressway.",
  },
  {
    question: "Is it a good time to buy property in Sector 150 Noida?",
    answer:
      "Yes, it can be a good time to buy property in Sector 150 Noida in 2026 if your office is on the Noida Expressway and you can wait till handover. The location has low-density planning, metro access nearby at Sector 148, and passenger flights from Jewar from June 2026. Match the quote to your monthly payment and your move-in date. Pre-launch and under-construction projects are different products.",
  },
  {
    question: "Which projects are there in Sector 150 Noida in 2026?",
    answer:
      "The projects in Sector 150 Noida in 2026 that we take buyers to see are Prateek Sector 150 Noida, Ace Sector 150 Noida, Prestige Sector 150 Noida, and Prateek Canary. The first three are pre-launch. Canary faces the golf course, with possession around October 2027. If you want another Noida Expressway address, we also show flats in Noida at Sector 98 and Sector 94.",
  },
  {
    question: "What is the price of flats in Sector 150 Noida in 2026?",
    answer:
      "The price of flats in Sector 150 Noida in 2026 depends on the project. Asking prices often sit near ₹12,000 to ₹15,000 per sq ft. Pre-launch quotes start from about ₹16,500 per sq ft at Prateek, about ₹16,995 at Ace, and about ₹18,500 at Prestige. A 3 BHK Elite at Prateek Canary is from about ₹2.89 Cr. Ask for the full cost on a named unit before you compare two projects.",
  },
  {
    question: "How does Sector 150 Noida compare with Greater Noida?",
    answer:
      "Sector 150 Noida compares with Greater Noida as a Noida Expressway address at a higher quote. Greater Noida often gives more carpet for the same monthly payment. Look at Sobha Rivana, Godrej Majesty, Godrej Global Business City, Panchsheel Greens 2, and Irish ETA-1 when you want that extra space. Keep the weekday drive in the comparison, not only the rate per sq ft.",
  },
  {
    question: "How close is Sector 150 Noida to Jewar Airport and the metro?",
    answer:
      "Sector 150 Noida is about 35 to 46 km from Noida International Airport at Jewar. Passenger flights started in June 2026. Off-peak, many people do that drive in 40 to 45 minutes. The nearest metro most buyers use is Sector 148 on the Aqua Line, about 3 to 4 km by road. There is no metro station inside Sector 150.",
  },
  {
    question: "Can Celeste Abode help me buy a flat in Sector 150 Noida?",
    answer:
      "Yes. Celeste Abode can help you buy a flat in Sector 150 Noida. We sit on the buyer side. We walk you through the location, the current quotes, the full cost, RERA, and a site visit. If Sector 150 is not the right project, we show properties in Noida, properties in Greater Noida, and Properties in Yamuna Expressway that fit the same budget.",
  },
];

const CTA_SIZER_LABELS = ["Properties in Noida", "Book a free consultation"] as const;

const CTA_SIZER =
  "invisible col-start-1 row-start-1 block h-0 max-h-0 overflow-hidden whitespace-nowrap px-5 py-2.5 text-sm font-medium font-poppins";

export function Sector150NoidaPropertyPriceTrends2026CtaPair({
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

export function Sector150NoidaPropertyPriceTrends2026Content() {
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
            <a href="#sector-150-noida-location" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Sector 150 Noida Location
            </a>
          </li>
          <li>
            <a href="#sector-150-noida-property-price-trends" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Sector 150 Noida Property Price Trends
            </a>
          </li>
          <li>
            <a href="#investment-opportunities" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Investment Opportunities
            </a>
          </li>
          <li>
            <a href="#future-growth" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Future Growth
            </a>
          </li>
          <li>
            <a href="#compare-table" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              How The Quotes Compare
            </a>
          </li>
          <li>
            <a href="#who-helps" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              How We Help
            </a>
          </li>
          <li>
            <a href="#faq" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Common Questions
            </a>
          </li>
        </ol>
      </nav>

      <section id="lead" className="scroll-mt-24 mb-12">
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Sector 150 Noida sits on the Noida-Greater Noida Expressway. Families look here for open space, a quieter
          stretch of road, and a clear run toward Greater Noida and Jewar. Asking prices for flats in Sector 150 Noida
          often sit near ₹12,000 to ₹15,000 per sq ft. New launches quote higher. This page covers the location, the
          2026 prices, and the four projects we take buyers to see inside the sector.
        </p>
        <blockquote className="my-8 border-l-4 border-[#CBB27A] bg-gray-50 px-5 py-4 text-[15px] leading-relaxed text-gray-800 md:text-base">
          First see whether the weekday drive from Sector 150 works. Then read the quote on the unit. The sector
          number is not the price.
        </blockquote>
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Start from{" "}
          <Link href={PROPERTIES_NOIDA} className={LINK}>
            Properties in Noida
          </Link>
          . If you also work toward Greater Noida, we open{" "}
          <Link href={PROPERTIES_GN} className={LINK}>
            Properties in Greater Noida
          </Link>{" "}
          on the same day.
        </p>
      </section>

      <section id="sector-150-noida-location" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Sector 150 Noida Location
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            The Sector 150 Noida location is a sports-city belt on the Noida Expressway. Planning kept more open
            ground here than in packed mid-Noida sectors. That is why many buyers who work in Noida, and who want a
            quieter neighbourhood, put this address on the shortlist.
          </p>
          <p>
            Aqua Line metro at Sector 148 is about 3 to 4 km. There is no station inside Sector 150. You will need a
            car or an auto for that stretch. Noida International Airport at Jewar is about 35 to 46 km on the Yamuna
            Expressway. Passenger flights started in June 2026. Off-peak, many people do that drive in 40 to 45
            minutes. Greater Noida is the next stretch on the same Expressway.
          </p>
          <p>
            South Delhi is farther. Plan 45 to 75 minutes on a busy morning if that is your office. The Expressway is
            the main help. The short stretch from the project gate to the ramp still matters. We time that drive with
            you from the project you like.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_1}
            alt="Sector 150 Noida on the Noida Expressway"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Sector 150 Noida on the Expressway. Open space, a clear run toward Greater Noida, and new towers in the
          sports-city belt.
        </figcaption>
      </figure>

      <section id="sector-150-noida-property-price-trends" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Sector 150 Noida Property Price Trends
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Asking prices for property in Sector 150 Noida often sit near ₹12,000 to ₹15,000 per sq ft before parking
            and extra floor charges. That band is useful. It is not a booking letter. A new launch on the same
            location can sit ₹2,000 to ₹6,000 per sq ft above it because the project is early and the quote is for a
            specific tower.
          </p>
          <p>
            Four projects sit inside Sector 150.{" "}
            <Link href={PRATEEK_SECTOR_150} className={LINK}>
              Prateek Sector 150 Noida
            </Link>{" "}
            is first. It is the Prateek pre-launch. Quotes start from about ₹16,500 per sq ft. The booking amount is
            ₹10 lakh. The project name and RERA number are still awaited.
          </p>
          <p>
            Next is{" "}
            <Link href={ACE_SECTOR_150} className={LINK}>
              Ace Sector 150 Noida
            </Link>
            . Also pre-launch. Quotes start from about ₹16,995 per sq ft. The plan is about 15 acres, 11 towers, and 3,
            4 and 4.5 BHK.
          </p>
          <p>
            Then{" "}
            <Link href={PRESTIGE_SECTOR_150} className={LINK}>
              Prestige Sector 150 Noida
            </Link>
            . Prestige Group pre-launch on this Expressway. 2, 3 and 4 BHK, from about 1,300 to 3,250 sq ft. Expected
            from about ₹18,500 per sq ft. Around 15 acres, as marketed. Official name and RERA are awaited. This is
            Prestige&apos;s second major NCR project after The Prestige City in Ghaziabad.
          </p>
          <p>
            Then{" "}
            <Link href={PRATEEK_CANARY} className={LINK}>
              Prateek Canary
            </Link>
            . Same builder as the first Prateek project. It faces the golf course. The 3 BHK Elite is from about
            ₹2.89 Cr. Possession is around October 2027. You pay GST on the under-construction amount, usually 5
            percent. You also get a date you can plan around, which the three pre-launch projects cannot give you yet.
          </p>
        </div>
      </section>

      <section id="investment-opportunities" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Investment Opportunities
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Buyers who want to buy property in Sector 150 Noida usually choose one of three paths. Live here and wait
            till handover. Book a pre-launch project if the quote and the builder fit. Or keep Sector 150 as the
            commute test and buy more carpet in Greater Noida.
          </p>
          <p>
            If you work in Noida or on the Expressway, a flat in Sector 150 Noida is a weekday product. You save the
            longer drive from Greater Noida or the Yamuna Expressway. A five to seven year hold works when the tower
            delivers and other families move in.
          </p>
          <p>
            The rest of the Noida Expressway is a different price map.{" "}
            <Link href={SMART_WORLD_ELIE_SAAB} className={LINK}>
              Smart World Elie Saab Residencies
            </Link>{" "}
            in Sector 98,{" "}
            <Link href={TRUMP_TOWERS_NOIDA} className={LINK}>
              Trump Towers Noida
            </Link>{" "}
            in Sector 94,{" "}
            <Link href={IVORY_COUNTY} className={LINK}>
              Ivory County
            </Link>
            ,{" "}
            <Link href={SMART_WORLD_LE_COURTYARD} className={LINK}>
              Smart World Le Courtyard
            </Link>
            , and{" "}
            <Link href={JACOB_AND_CO} className={LINK}>
              M3M Jacob &amp; Co
            </Link>{" "}
            sit on other sectors. Use them to see if Sector 150 is the right Expressway address. Browse{" "}
            <Link href={PROPERTIES_NOIDA} className={LINK}>
              Properties in Noida
            </Link>{" "}
            and{" "}
            <Link href={FLATS_NOIDA} className={LINK}>
              flats for sale in Noida
            </Link>{" "}
            when you want that wider set.
          </p>
          <p>
            If you want more space for the same monthly payment, look at{" "}
            <Link href={PROPERTIES_GN} className={LINK}>
              properties in Greater Noida
            </Link>
            .{" "}
            <Link href={SOBHA_RIVANA} className={LINK}>
              Sobha Rivana
            </Link>
            ,{" "}
            <Link href={GODREJ_MAJESTY} className={LINK}>
              Godrej Majesty
            </Link>
            ,{" "}
            <Link href={GODREJ_GBC} className={LINK}>
              Godrej Global Business City
            </Link>{" "}
            from about ₹1.35 Cr booking amount,{" "}
            <Link href={PANCHSHEEL_GREENS_2} className={LINK}>
              Panchsheel Greens 2
            </Link>
            , and{" "}
            <Link href={IRISH_ETA_1} className={LINK}>
              Irish ETA-1
            </Link>{" "}
            are the projects we put next to Sector 150. Also see{" "}
            <Link href={FLATS_GN} className={LINK}>
              flats for sale in Greater Noida
            </Link>
            .
          </p>
          <p>
            A longer hold, and a lower entry, sits on{" "}
            <Link href={PROPERTIES_YE} className={LINK}>
              Properties in Yamuna Expressway
            </Link>
            .{" "}
            <Link href={ACE_VERDE} className={LINK}>
              Ace Verde
            </Link>{" "}
            and{" "}
            <Link href={ACE_TERRA} className={LINK}>
              Ace Terra
            </Link>{" "}
            are the two we keep in that set. Jewar is closer on the map. Your office may not be. Use Yamuna when the
            hold is long and the weekday drive still works.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_2}
            alt="Flats in Sector 150 Noida along the Expressway"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Low density is part of why Sector 150 Noida quotes sit above many other Expressway sectors.
        </figcaption>
      </figure>

      <section id="future-growth" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Future Growth
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Future growth of Sector 150 Noida is tied to daily life, not only to a rate card. Metro access at Sector
            148. Passenger flights from Jewar from June 2026. Finished clubs, parks, and occupied towers on this
            sports-city belt.
          </p>
          <p>
            Part of the airport story is already in the quote. That is normal. Buyers still pay more for a tower that
            has a date, a view they can stand in, and neighbours on the floor. Delivery is the growth you can use.
          </p>
          <p>
            Stamp duty, registration, and GST sit on top of the rate card. Under-construction GST is usually 5
            percent. Ready flats skip that GST but cost more on day one. Ask for the full cost on a named unit. Then
            compare Sector 150 with one Greater Noida project and, if the hold is long, one Yamuna project. Three
            quotes. One commute. That is enough.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_3}
            alt="Noida Expressway toward Sector 150 Noida and Greater Noida"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Metro at Sector 148 and Jewar flights from June 2026 are the two dates buyers ask about most.
        </figcaption>
      </figure>

      <section id="compare-table" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          How The Quotes Compare
        </h2>
        <p className="mb-6 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          These are working quotes as of late 2026 for projects in Sector 150 Noida. They move with floor, view, and
          payment plan. Use them to rank the four projects. Then open the project page for the current card.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full min-w-[720px] text-left text-sm text-gray-700">
            <thead className="bg-[#0f1112] text-xs font-semibold uppercase tracking-wide text-white">
              <tr>
                <th className="px-4 py-3">Project</th>
                <th className="px-4 py-3">2026 Quote</th>
                <th className="px-4 py-3">This Fits You If</th>
              </tr>
            </thead>
            <tbody>
              {PRICE_ROWS.map((row) => (
                <tr key={row.project} className="border-t border-gray-200 odd:bg-white even:bg-gray-50/80">
                  <td className="px-4 py-3 align-top font-semibold text-gray-900">{row.project}</td>
                  <td className="px-4 py-3 align-top">{row.quote}</td>
                  <td className="px-4 py-3 align-top">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="who-helps" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          How We Help
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            You tell us where you work, your budget, and when you want to move. We sit with Prateek Sector 150, Ace
            Sector 150, Prestige Sector 150, and Prateek Canary, then the full cost and your weekday drive. Then we
            take you to the projects that fit, and we stay with you on the papers.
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
                Share your office and budget. We will set up Sector 150 Noida and the Noida Expressway projects that
                fit.
              </p>
            </div>
          </div>
          <div className="flex justify-center px-4 py-4 sm:px-5">
            <Sector150NoidaPropertyPriceTrends2026CtaPair direction="row" hero />
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 mb-14">
        <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Common Questions
        </h2>
        <SobhaRivanaFaqAccordion items={sector150NoidaPropertyPriceTrends2026FaqSchemaItems} />
      </section>
    </div>
  );
}
