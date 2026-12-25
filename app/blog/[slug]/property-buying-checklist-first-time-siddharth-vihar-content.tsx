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

const VISUAL_1 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/BLOG%3A%202%20BHK%20vs%203%20BHK%20Flats%20in%20Siddharth%20Vihar%3A/2%20BHK%20vs%203%20BHK%20Flats%20in%20Siddharth%20Vihar_1.webp";

const VISUAL_2 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/BLOG%3A%20Ready-to-Move%20vs%20Under-Construction%20Property%20in%20Siddharth%20Vihar%3A/Ready-to-Move%20vs%20Under-Construction%20Property%20in%20Siddharth%20Vihar_2.webp";

const VISUAL_3 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/blog_siddarthvihar_connectivity/siddarthvihar_2.webp";

const CHECKLIST_ROWS: { step: string; doThis: string; why: string }[] = [
  {
    step: "1. Budget and EMI",
    doThis: "Fix the monthly EMI you can pay, not the brochure price. Add parking, GST on a new tower, stamp duty, and registration.",
    why: "Your budget can become unrealistic if you calculate the EMI using only the base price. Banks look at your income. The full cost includes extras.",
  },
  {
    step: "2. Drive to office",
    doThis: "Drive from the project to your office on a weekday morning. Do the same for school if you have kids.",
    why: "Siddharth Vihar sits on NH-24 and the Delhi-Meerut Expressway. A Sunday commute may not reflect weekday traffic conditions.",
  },
  {
    step: "3. Size of the flat",
    doThis: "Decide 2 BHK or 3 BHK before you fall in love with a sample. Most new developments here offer larger configurations, including 3 and 4 BHK apartments.",
    why: "A 2 BHK can keep EMI lower. A 3 BHK is what most new launches here actually sell.",
  },
  {
    step: "4. Possession Timeline",
    doThis: "If you need to live here in 2026, look at a ready society nearby. If you can wait, a new Siddharth Vihar tower can still fit.",
    why: "Most new stock here is under construction. Possession on paper can sit years out. Match the date to your life.",
  },
  {
    step: "5. RERA and papers",
    doThis: "We read the RERA file for the tower you are buying. You do not hunt a government website yourself.",
    why: "First-time buyers often pay before they know the registration number, the promoter, and the possession on record.",
  },
  {
    step: "6. Payment plan",
    doThis: "See how much you pay now, how much at each slab, and what happens if possession slips.",
    why: "A low booking amount does not necessarily mean a lower overall purchase cost. The plan decides cash you need after the first cheque.",
  },
];

export const propertyBuyingChecklistSiddharthViharFaqSchemaItems: {
  question: string;
  answer: string;
}[] = [
  {
    question: "What should a first-time homebuyer check before buying property in Siddharth Vihar?",
    answer:
      "Fix EMI and the full cost, including parking, GST, stamp duty, and registration. Drive to office on a weekday morning. Decide 2 BHK or 3 BHK. Decide if you need keys this year or can wait. We handle the RERA papers. You visit only the projects that still match.",
  },
  {
    question: "Is Siddharth Vihar a good place to buy property for a first home?",
    answer:
      "Yes if you want a new home on NH-24 and the Delhi-Meerut Expressway, and you can wait for a new tower. It is less of a fit if you need a chemist and a school in the lane this month. Indirapuram next door still works for a ready first home.",
  },
  {
    question: "How do I buy a flat in Siddharth Vihar as a first-time buyer?",
    answer:
      "Start with budget and move-in date. Then shortlist SG Nakshatra and AU Cosmos Corner in Siddharth Vihar. Add The Prestige City if you want a township on the same highway. Add Karyan if you need a smaller 2 BHK. We quote the actual flat and take you there.",
  },
  {
    question: "What extra costs sit on a new flat in Siddharth Vihar?",
    answer:
      "Parking, PLC, and GST on under-construction flats. Ready flats sold after a completion certificate generally do not carry GST. Stamp duty and registration in Uttar Pradesh depend on how the property is owned and can change. Confirm the current rates with the registrar and your bank, then add those costs before you lock EMI.",
  },
  {
    question: "Should a first-time buyer pick ready or under-construction in Siddharth Vihar?",
    answer:
      "Ready if you need keys this year. Under construction if you can wait and the full cost after GST still fits. New 3 and 4 BHK towers are the main stock here. SG Nakshatra is under construction. Possession on paper is years out. Match that date to when you need to move.",
  },
  {
    question: "Do I need a home loan to buy a flat in Siddharth Vihar?",
    answer:
      "Most first-time buyers use a bank loan. Get a sanction letter before you book, so you know the EMI the bank will actually give. We line the project up with that amount. You still choose the bank.",
  },
  {
    question: "Which projects should a first-time buyer see in Siddharth Vihar?",
    answer:
      "SG Nakshatra for a 3 or 4 BHK, from about ₹8,899 per sq ft plus PLC and GST. AU Cosmos Corner is also in Siddharth Vihar. The Prestige City on Indirapuram Extension if you want a Prestige township on NH-24 and can wait longer. Karyan if you need a smaller 2 BHK on the same road.",
  },
  {
    question: "Can Celeste Abode walk a first-time buyer through Siddharth Vihar?",
    answer:
      "Yes. Tell us where you work, your budget, and whether you need keys this year. We handle the RERA papers. You do not have to hunt listings yourself. We only take you to projects that match what you asked for.",
  },
];

const CTA_SIZER_LABELS = ["Properties in Ghaziabad", "Book a free consultation"] as const;

const CTA_SIZER =
  "invisible col-start-1 row-start-1 block h-0 max-h-0 overflow-hidden whitespace-nowrap px-5 py-2.5 text-sm font-medium font-poppins";

export function PropertyBuyingChecklistSiddharthViharCtaPair({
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

export function PropertyBuyingChecklistSiddharthViharContent() {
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
            <a href="#buy-property" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Buying Property in Siddharth Vihar
            </a>
          </li>
          <li>
            <a href="#buy-flat" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Choosing a Flat in Siddharth Vihar
            </a>
          </li>
          <li>
            <a href="#checklist-table" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              First-Time Homebuyer Checklist
            </a>
          </li>
          <li>
            <a href="#buying-guide" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Property Buying Guide
            </a>
          </li>
          <li>
            <a href="#who-helps" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              First-Time Homebuying in Siddharth Vihar
            </a>
          </li>
          <li>
            <a href="#faq" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Siddharth Vihar Homebuyer Checklist FAQs
            </a>
          </li>
        </ol>
      </nav>

      <section id="lead" className="scroll-mt-24 mb-12">
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Buying your first home in Siddharth Vihar can be confusing when you start looking at projects before setting
          your budget, commute and possession requirements. People like a sample flat, then find the EMI, the GST, or
          the possession date does not fit.
        </p>
        <blockquote className="my-8 border-l-4 border-[#CBB27A] bg-gray-50 px-5 py-4 text-[15px] leading-relaxed text-gray-800 md:text-base">
          Write three things before you visit: where you work, what EMI you can pay, and when you need keys. Then look
          at projects. Not the other way around.
        </blockquote>
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          This checklist is for first-time homebuyers considering Siddharth Vihar, whether they work in Ghaziabad, Delhi
          or Noida. Explore{" "}
          <Link href={PROPERTIES_GHZ} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
            properties in Ghaziabad
          </Link>{" "}
          or use this checklist to evaluate your options before booking.
        </p>
      </section>

      <section id="buy-property" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Buying Property in Siddharth Vihar
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Siddharth Vihar is located along NH-24 and the Delhi-Meerut Expressway, making it an option for buyers
            commuting towards Delhi, Noida and other parts of Ghaziabad. Shaheed Sthal Metro Station is accessible by
            road, while the Namo Bharat corridor adds another connectivity option for commuters. A weekday drive from
            the tower you will actually buy still matters more than a map estimate.
          </p>
          <p>
            Property listings indicate asking prices for high-rise apartments in Siddharth Vihar in the range of
            ₹9,300–₹9,800 per sq. ft., although prices vary by project, floor, configuration and payment plan.{" "}
            <Link href={SG_NAKSHATRA} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              SG Nakshatra
            </Link>
            , for example, has quoted prices starting around ₹8,899 per sq. ft., excluding additional charges such as
            PLC and GST. However, the base price alone does not reflect the final cost of buying a flat. Add parking
            and GST on a new tower before you tell the bank your budget.
          </p>
          <p>
            Buyers who need an established neighbourhood with schools, shops and daily conveniences already in place may
            also consider nearby Indirapuram. Siddharth Vihar may be more suitable for those looking for a newer
            development along the expressway who are comfortable waiting for construction and possession.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_1}
            alt="Buying property in Siddharth Vihar: first-time buyers comparing new high-rise homes"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Fix EMI, commute, and move-in date before you visit a sample flat in Siddharth Vihar.
        </figcaption>
      </figure>

      <section id="buy-flat" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Choosing a Flat in Siddharth Vihar
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            For many first-time buyers in Siddharth Vihar, a 3 BHK in a new high-rise is a popular choice, particularly
            for families looking for an additional room. However, a 2 BHK or a 2 BHK with a study may be more suitable
            if keeping the EMI manageable is a priority.{" "}
            <Link href={KARYAN_NH24} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              Karyan on NH-24
            </Link>{" "}
            offers smaller configurations, including 2 BHK and 2 BHK-plus-study options, which may suit buyers looking
            for a more manageable budget.
          </p>
          <p>
            <Link href={AU_COSMOS} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              AU Cosmos Corner
            </Link>{" "}
            is also in Siddharth Vihar.{" "}
            <Link href={PRESTIGE_CITY} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              The Prestige City
            </Link>{" "}
            is a larger township development along NH-24. Buyers considering it should evaluate the project’s
            construction and possession timeline, location, pricing and overall township offering before making a
            decision.
          </p>
          <p>
            Walk the actual plan. Check carpet area, not only BHK on the hoarding. Check which floor, which facing, and
            whether parking is in the price. Instead of relying on average listing prices, compare the actual unit you
            intend to buy, including its carpet area, floor, facing, parking and total cost. See{" "}
            <Link href={FLATS_GHZ} className="font-medium text-[#8a7340] underline-offset-2 hover:underline">
              flats in Ghaziabad
            </Link>{" "}
            if you also want a ready floor in the wider city.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_2}
            alt="Choosing a flat in Siddharth Vihar: under-construction towers versus a ready home"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Decide whether you can wait for a new tower in Siddharth Vihar or need keys this year.
        </figcaption>
      </figure>

      <section id="checklist-table" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          First-Time Homebuyer Checklist
        </h2>
        <p className="mb-6 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Do these in order. Skipping a row is how first-time buyers overpay or book the wrong stage of construction.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full min-w-[720px] text-left text-sm text-gray-700">
            <thead className="bg-[#0f1112] text-xs font-semibold uppercase tracking-wide text-white">
              <tr>
                <th className="px-4 py-3">Step</th>
                <th className="px-4 py-3">What You Do</th>
                <th className="px-4 py-3">Why It Matters</th>
              </tr>
            </thead>
            <tbody>
              {CHECKLIST_ROWS.map((row) => (
                <tr key={row.step} className="border-t border-gray-200 odd:bg-white even:bg-gray-50/80">
                  <td className="px-4 py-3 align-top font-semibold text-gray-900">{row.step}</td>
                  <td className="px-4 py-3 align-top">{row.doThis}</td>
                  <td className="px-4 py-3 align-top">{row.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="buying-guide" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Property Buying Guide for Siddharth Vihar
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Buying a home in Siddharth Vihar comes down to a few important decisions: your total budget, daily commute,
            preferred apartment size, possession timeline and the project&apos;s legal documents.
          </p>
          <p>
            GST, stamp duty and registration change the total cost of a new flat. GST on under-construction homes is
            often quoted at 5 percent for typical 3 and 4 BHK units, which is not the 1 percent affordable rate. Ready
            flats sold after a completion certificate generally do not carry GST. Stamp duty and registration in Uttar
            Pradesh depend on how the property is owned and can change. Confirm the current rates with the registrar
            and your bank before you book. Then match projects to the EMI the bank will actually sanction.
          </p>
          <p>
            We treat RERA as our job. We read the file for the tower you are actually buying: registration, promoter,
            and possession on record. SG Nakshatra is under construction. Possession on paper is years out. The Prestige
            City is a longer wait on the same highway. That wait is fine if it matches when you need keys. It is not
            fine if you have already given notice on a rented house.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_3}
            alt="Siddharth Vihar property buying guide: weekday commute on NH-24 and the expressway"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Start with the weekday drive to office, then the papers and the EMI.
        </figcaption>
      </figure>

      <section id="who-helps" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          First-Time Homebuying in Siddharth Vihar
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            We help first-time homebuyers compare residential projects in Ghaziabad based on their budget, workplace,
            preferred apartment size and possession timeline. If you are considering Siddharth Vihar, we can help you
            evaluate projects such as SG Nakshatra, AU Cosmos Corner, The Prestige City and Karyan, compare available
            units and understand the costs and documents involved before you make a decision.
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
                Tell us where you work, your budget, and when you need keys. We will walk this checklist with you.
              </p>
            </div>
          </div>
          <div className="flex justify-center px-4 py-4 sm:px-5">
            <PropertyBuyingChecklistSiddharthViharCtaPair direction="column" hero />
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 mb-14">
        <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Siddharth Vihar Homebuyer Checklist FAQs
        </h2>
        <SobhaRivanaFaqAccordion items={propertyBuyingChecklistSiddharthViharFaqSchemaItems} />
      </section>
    </div>
  );
}
