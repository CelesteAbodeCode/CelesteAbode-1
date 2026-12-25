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
const SOBHA_RIVANA = "/properties-in-greater-noida-west/sobha-rivana";
const GODREJ_MAJESTY = "/properties-in-greater-noida-west/godrej-majesty";
const GODREJ_GBC = "/properties-in-greater-noida/godrej-global-business-city-greater-noida";
const PANCHSHEEL_GREENS_2 = "/properties-in-greater-noida-west/panchsheel-greens-ii";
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

const PRICE_ROWS: { href: string; project: string; quote: string; note: string }[] = [
  {
    href: PRATEEK_SECTOR_150,
    project: "Prateek Sector 150",
    quote: "From ₹16,500/sq. ft.",
    note: "Pre-launch; ₹10 lakh booking amount; official project name and RERA details awaited",
  },
  {
    href: ACE_SECTOR_150,
    project: "ACE Sector 150",
    quote: "From ₹16,995/sq. ft.",
    note: "Proposed 15-acre development with 11 towers and 3, 4 and 4.5 BHK configurations",
  },
  {
    href: PRESTIGE_SECTOR_150,
    project: "Prestige Sector 150",
    quote: "Expected from ₹18,500/sq. ft.",
    note: "Pre-launch; 2, 3 and 4 BHK; approximately 1,300–3,250 sq. ft.; project name and RERA details awaited",
  },
  {
    href: PRATEEK_CANARY,
    project: "Prateek Canary",
    quote: "3 BHK Elite from ₹2.89 Cr.",
    note: "Golf-course-facing project; expected possession around October 2027",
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
              Sector 150 Noida Investment Opportunities
            </a>
          </li>
          <li>
            <a href="#future-growth" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Sector 150 Noida Future Growth
            </a>
          </li>
          <li>
            <a href="#compare-table" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Sector 150 Noida Project Prices Compared
            </a>
          </li>
          <li>
            <a href="#who-helps" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Buying Property in Sector 150 Noida
            </a>
          </li>
          <li>
            <a href="#faq" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Sector 150 Noida Property Price FAQs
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
            Property prices in Sector 150 Noida generally range between ₹12,000 and ₹15,000 per sq. ft. for many
            existing projects, although rates vary depending on the project, tower, floor and unit. These prices
            provide a broad market reference, but they may not reflect the cost of buying in a new launch. Pre-launch
            projects in the sector are currently being quoted at higher rates, with some starting ₹2,000–₹6,000 per
            sq. ft. above the existing market range.
          </p>
          <p>Four projects are currently attracting attention in Sector 150.</p>
          <p>
            <Link href={PRATEEK_SECTOR_150} className={LINK}>
              Prateek Sector 150 Noida
            </Link>{" "}
            is a proposed pre-launch project with indicative prices starting around ₹16,500 per sq. ft. and a booking
            amount of ₹10 lakh. The project&apos;s official name and RERA registration details are yet to be announced.
          </p>
          <p>
            <Link href={ACE_SECTOR_150} className={LINK}>
              ACE Sector 150 Noida
            </Link>{" "}
            is another upcoming project, with indicative prices starting around ₹16,995 per sq. ft. The proposed
            development is spread across approximately 15 acres and is planned to include 11 towers with 3, 4 and 4.5
            BHK apartments.
          </p>
          <p>
            <Link href={PRESTIGE_SECTOR_150} className={LINK}>
              Prestige Sector 150 Noida
            </Link>{" "}
            is also in the pre-launch stage. The proposed development is expected to offer 2, 3 and 4 BHK apartments
            ranging from approximately 1,300 to 3,250 sq. ft., with indicative prices starting around ₹18,500 per sq.
            ft. The project name and RERA details are still awaited. This would be Prestige Group&apos;s second major
            residential development in NCR after The Prestige City in Ghaziabad.
          </p>
          <p>
            <Link href={PRATEEK_CANARY} className={LINK}>
              Prateek Canary
            </Link>
            , in contrast, is an established project with a defined possession timeline. The 3 BHK Elite configuration
            is quoted from approximately ₹2.89 crore. The project faces the golf course and has an expected possession
            timeline of around October 2027. Since it is under construction, GST is applicable as per the prevailing
            rules.
          </p>
        </div>
      </section>

      <section id="investment-opportunities" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Sector 150 Noida Investment Opportunities
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Buyers considering Sector 150 generally have three options: purchase a home for future use, consider an
            early-stage project based on its pricing and development plans, or compare the sector with other locations
            across Greater Noida.
          </p>
          <p>
            For buyers working in Noida or along the Noida Expressway, Sector 150 may offer a convenient location for
            their daily commute. However, the decision should also account for the project&apos;s possession timeline,
            actual connectivity from the tower, and the distance to workplaces and everyday amenities. A long-term
            investment horizon may make sense for some buyers, but it should not be based solely on expectations of
            future price appreciation.
          </p>
          <p>
            Other sectors along the Noida Expressway offer different price points and project options.{" "}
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
            </Link>{" "}
            and{" "}
            <Link href={JACOB_AND_CO} className={LINK}>
              M3M Jacob &amp; Co.
            </Link>{" "}
            can be considered when comparing locations and budgets across the Expressway. Explore{" "}
            <Link href={PROPERTIES_NOIDA} className={LINK}>
              properties in Noida
            </Link>{" "}
            or{" "}
            <Link href={FLATS_NOIDA} className={LINK}>
              flats for sale in Noida
            </Link>{" "}
            for a wider selection.
          </p>
          <p>
            Buyers looking for more space or a different price range can also compare projects in Greater Noida.
            Options such as{" "}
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
            </Link>
            ,{" "}
            <Link href={PANCHSHEEL_GREENS_2} className={LINK}>
              Panchsheel Greens 2
            </Link>{" "}
            and{" "}
            <Link href={IRISH_ETA_1} className={LINK}>
              Irish ETA-1
            </Link>{" "}
            offer alternatives worth evaluating. Buyers can browse{" "}
            <Link href={PROPERTIES_GN} className={LINK}>
              properties in Greater Noida
            </Link>{" "}
            or{" "}
            <Link href={FLATS_GN} className={LINK}>
              flats for sale in Greater Noida
            </Link>{" "}
            to compare available options.
          </p>
          <p>
            <Link href={PROPERTIES_YE} className={LINK}>
              Properties in Yamuna Expressway
            </Link>{" "}
            is another market for buyers with a longer investment horizon. Projects such as{" "}
            <Link href={ACE_VERDE} className={LINK}>
              ACE Verde
            </Link>{" "}
            and{" "}
            <Link href={ACE_TERRA} className={LINK}>
              ACE Terra
            </Link>{" "}
            can be considered, particularly by buyers interested in the region&apos;s long-term development. However,
            proximity to Jewar Airport does not automatically make the location suitable for everyone. The distance
            from your workplace and your intended holding period should remain important factors.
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
          Sector 150 Noida Future Growth
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            The future development of Sector 150 will depend on how its infrastructure, connectivity and residential
            developments progress over the coming years. Metro connectivity through Sector 148, developments around
            Jewar Airport, and the completion and occupancy of residential projects are among the factors buyers may
            consider when evaluating the sector.
          </p>
          <p>
            However, much of the future infrastructure development is already reflected in current property prices.
            Buyers should therefore look beyond projected growth and evaluate what is available today, including the
            project&apos;s construction progress, possession timeline, surrounding infrastructure and everyday
            connectivity.
          </p>
          <p>
            Additional costs such as stamp duty, registration charges and GST on under-construction properties should
            also be included in the purchase budget. Instead of comparing only the price per sq. ft., request the
            complete cost for a specific unit.
          </p>
          <p>
            A practical comparison would include one project in Sector 150, one in Greater Noida and, if your
            investment horizon is longer, one along the Yamuna Expressway. Compare the total cost, commute, possession
            timeline and development status before making a decision.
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
          Sector 150 Noida Project Prices Compared
        </h2>
        <p className="mb-6 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Use this table as a starting point. Prices and project details are indicative and subject to change.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full min-w-[720px] text-left text-sm text-gray-700">
            <thead className="bg-[#0f1112] text-xs font-semibold uppercase tracking-wide text-white">
              <tr>
                <th className="px-4 py-3">Project</th>
                <th className="px-4 py-3">Indicative Price</th>
                <th className="px-4 py-3">Key Details</th>
              </tr>
            </thead>
            <tbody>
              {PRICE_ROWS.map((row) => (
                <tr key={row.project} className="border-t border-gray-200 odd:bg-white even:bg-gray-50/80">
                  <td className="px-4 py-3 align-top font-semibold text-gray-900">
                    <Link href={row.href} className={LINK}>
                      {row.project}
                    </Link>
                  </td>
                  <td className="px-4 py-3 align-top">{row.quote}</td>
                  <td className="px-4 py-3 align-top">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-gray-500 md:text-sm">
          Prices and project details are indicative and subject to change. Confirm the current price, specifications,
          approvals and possession details directly before booking.
        </p>
      </section>

      <section id="who-helps" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Buying Property in Sector 150 Noida
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Tell us your budget, where you work and when you plan to move. We help you compare Prateek Sector 150, ACE
            Sector 150, Prestige Sector 150 and Prateek Canary based on their pricing, configurations, possession
            timelines and overall suitability.
          </p>
          <p>
            We also help you evaluate the total cost of a specific unit, understand the project details and review the
            relevant documents before you make a booking. Our aim is to help you shortlist projects that match your
            requirements rather than simply showing you every available option.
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
          Sector 150 Noida Property Price FAQs
        </h2>
        <SobhaRivanaFaqAccordion items={sector150NoidaPropertyPriceTrends2026FaqSchemaItems} />
      </section>
    </div>
  );
}
