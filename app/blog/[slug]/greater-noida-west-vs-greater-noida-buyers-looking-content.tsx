import Image from "next/image";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { SobhaRivanaFaqAccordion } from "./sobha-rivana-faq-accordion";

const CONSULT = "/request-a-free-consultation";
const PROPERTIES_GN_WEST = "/properties-in-greater-noida-west";
const PROPERTIES_GN = "/properties-in-greater-noida";
const FLATS_GN = "/flats-for-sale-in-greater-noida";
const PROPERTIES_NOIDA = "/properties-in-noida";
const SOBHA_RIVANA = "/properties-in-greater-noida-west/sobha-rivana";
const CRC_MAESTA = "/properties-in-greater-noida-west/crc-maesta";
const IRISH_ETA_1 = "/properties-in-greater-noida/irish-eta-1-greater-noida";
const GODREJ_GBC = "/properties-in-greater-noida/godrej-global-business-city-greater-noida";
const SOBHA_AURUM = "/properties-in-greater-noida/sobha-aurum-sector-36-greater-noida";

const VISUAL_1 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/BLOG%3A%20Greater%20Noida%20West%20vs%20Greater%20Noida%3A%20Where%20Are%20Buyers%20Looking%3F/Greater%20Noida%20West%20vs%20Greater%20Noida_1.webp";
const VISUAL_2 = "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/metro_or_night_view.webp";
const VISUAL_3 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/blogs_hero_image/Elevation-Evening-View.webp";

const LINK = "font-medium text-[#8a7340] underline-offset-2 hover:underline";

const COMPARE_ROWS: { factor: string; west: string; greaterNoida: string }[] = [
  {
    factor: "What buyers usually want",
    west: "A larger apartment, a gated society, and a shorter drive toward Noida",
    greaterNoida: "A planned sector, metro access, and a more settled daily grid",
  },
  {
    factor: "Daily travel today",
    west: "Road first. NH-24, Sector 62 and the Noida link roads matter most",
    greaterNoida: "Aqua Line stations already serve Pari Chowk, Alpha 1 and nearby sectors",
  },
  {
    factor: "Search interest in Q3 2026",
    west: "Highest search rank among Greater Noida micro-markets",
    greaterNoida: "Alpha, Beta, Gamma and Delta still draw steady interest",
  },
  {
    factor: "Project style",
    west: "High-rise societies across Sector 1, Sector 10, Sector 16 and Techzone 4",
    greaterNoida: "A mix of societies, plotted sectors and newer townships",
  },
];

export const greaterNoidaWestVsGreaterNoidaFaqSchemaItems: {
  question: string;
  answer: string;
}[] = [
  {
    question: "What is the difference between Greater Noida West and Greater Noida?",
    answer:
      "The difference between Greater Noida West and Greater Noida is the kind of daily life each belt offers. Greater Noida West, also called Noida Extension, is a dense high-rise belt closer to Noida. Greater Noida is the planned city around Pari Chowk, Alpha, Beta, Gamma, Knowledge Park and the newer sectors.",
  },
  {
    question: "Where are buyers looking more in 2026, Greater Noida West or Greater Noida?",
    answer:
      "Buyers are looking more at Greater Noida West in 2026. In the July to September 2026 quarter, Greater Noida West ranked first for searches among Greater Noida micro-markets. Planned sectors around Pari Chowk and Alpha still hold buyers who want metro access and a settled address.",
  },
  {
    question: "Is Greater Noida West the same as Noida Extension?",
    answer:
      "Yes. Greater Noida West is the same belt that buyers and brokers still call Noida Extension. It sits beside Noida and is separate from the planned Greater Noida sectors around Pari Chowk.",
  },
  {
    question: "Does Greater Noida West have a metro station today?",
    answer:
      "Greater Noida West does not have an operating metro station today. The Aqua Line already runs in Greater Noida, with stations such as Pari Chowk and Alpha 1. An Aqua Line extension to Greater Noida West has been approved, and trains are not running on that stretch yet.",
  },
  {
    question: "Which Greater Noida West projects should buyers compare first?",
    answer:
      "Buyers comparing Greater Noida West projects can start with Sobha Rivana and CRC Maesta in Sector 1. Both are premium Sector 1 projects. A site visit still helps you compare layout, possession and the drive from each gate.",
  },
  {
    question: "Should I look at Greater Noida if my office is in Noida?",
    answer:
      "You can look at Greater Noida if your office is in Noida, especially if the Aqua Line fits your route. If your office is closer to Sector 62, NH-24 or west Noida, Greater Noida West often gives a shorter daily drive. Test the peak-hour trip before you choose a belt.",
  },
  {
    question: "What should I check before I choose Greater Noida West or Greater Noida?",
    answer:
      "Check the project RERA record, possession date, all-in cost and the actual commute from the gate. Compare at least two projects in the belt you prefer. The belt name is only the start. The project decides whether the buy works.",
  },
  {
    question: "Can Celeste Abode help me compare Greater Noida West and Greater Noida?",
    answer:
      "Yes. Celeste Abode can help you compare Greater Noida West and Greater Noida. We shortlist projects by location, commute, possession status and RERA papers, and we help you plan a site visit.",
  },
];

const CTA_SIZER_LABELS = ["Properties in Greater Noida West", "Book a free consultation"] as const;

const CTA_SIZER =
  "invisible col-start-1 row-start-1 block h-0 max-h-0 overflow-hidden whitespace-nowrap px-5 py-2.5 text-sm font-medium font-poppins";

export function GreaterNoidaWestVsGreaterNoidaCtaPair({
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
      {renderCell(PROPERTIES_GN_WEST, "Properties in Greater Noida West", "primary")}
      {renderCell(CONSULT, "Book a free consultation", "secondary")}
    </div>
  );
}

export function GreaterNoidaWestVsGreaterNoidaBuyersLookingContent() {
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
            <a href="#two-markets" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Greater Noida West vs Greater Noida: Two Different Markets
            </a>
          </li>
          <li>
            <a href="#where-buyers-look" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Where Buyers Are Looking in Greater Noida in 2026
            </a>
          </li>
          <li>
            <a href="#west-demand" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Greater Noida West Buyer Demand
            </a>
          </li>
          <li>
            <a href="#planned-demand" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Greater Noida Buyer Demand in Planned Sectors
            </a>
          </li>
          <li>
            <a href="#compare-table" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Greater Noida West vs Greater Noida Comparison
            </a>
          </li>
          <li>
            <a href="#west-projects" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Sobha Rivana and CRC Maesta in Greater Noida West
            </a>
          </li>
          <li>
            <a href="#gn-projects" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Greater Noida Projects Buyers Also Compare
            </a>
          </li>
          <li>
            <a href="#before-buy" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              What to Check Before You Choose a Belt
            </a>
          </li>
          <li>
            <a href="#who-helps" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Greater Noida West and Greater Noida Property Search
            </a>
          </li>
          <li>
            <a href="#faq" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Greater Noida West vs Greater Noida FAQs
            </a>
          </li>
        </ol>
      </nav>

      <section id="lead" className="scroll-mt-24 mb-12">
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Many buyers start with one search. They type Greater Noida, then they see Greater Noida West in the same
          shortlist. The two names sit close on a map. Daily life in each belt is different.
        </p>
        <p className="mt-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Greater Noida West is the high-rise belt beside Noida. People still call it Noida Extension. Buyers looking
          here often shortlist{" "}
          <Link href={SOBHA_RIVANA} className={LINK}>
            Sobha Rivana
          </Link>{" "}
          and{" "}
          <Link href={CRC_MAESTA} className={LINK}>
            CRC Maesta
          </Link>{" "}
          in Sector 1. Greater Noida is the planned city around Pari Chowk, Alpha, Beta, Gamma and Knowledge Park.
        </p>
        <p className="mt-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          The useful question is simple. Where are buyers looking now, and which belt fits your office, budget and
          move-in date?
        </p>
        <blockquote className="my-8 border-l-4 border-[#CBB27A] bg-gray-50 px-5 py-4 text-[15px] leading-relaxed text-gray-800 md:text-base">
          In the July to September 2026 quarter, Greater Noida West ranked first for buyer searches among Greater
          Noida micro-markets.
        </blockquote>
      </section>

      <section id="two-markets" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Greater Noida West vs Greater Noida: Two Different Markets
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Greater Noida West grew as a residential belt of gated societies. Sector 1, Sector 10, Sector 16 and
            Techzone 4 are the names buyers hear most. The draw is space, a newer tower, and a drive toward Noida.
            Sector 1 projects such as Sobha Rivana and CRC Maesta sit in that same West conversation.
          </p>
          <p>
            Greater Noida grew as a planned city. Roads are wider. Sectors have Greek letter names. The Aqua Line
            already stops at Knowledge Park II, Pari Chowk, Alpha 1 and Delta 1.
          </p>
          <p>
            Buyers who mix both belts in one list often compare the wrong things. A West society and a Pari Chowk
            sector can share a budget and still give you a different weekday.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_1}
            alt="Greater Noida West high-rise belt beside Noida compared with Greater Noida planned sectors around Pari Chowk"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Greater Noida West is the high-rise belt beside Noida. Greater Noida planned sectors sit further south around Pari Chowk.
        </figcaption>
      </figure>

      <section id="where-buyers-look" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Where Buyers Are Looking in Greater Noida in 2026
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Search data for July to September 2026 puts Greater Noida West first. It also ranked first for active
            listings. In the previous quarter it was third for searches, so interest moved up.
          </p>
          <p>
            Greater Noida as a whole saw only a small rise in demand that quarter. Supply grew faster than searches.
            The rate index eased a little. Buyers are still active. They are more careful about the project.
          </p>
          <p>
            3 BHK projects lead searches, followed by 2 BHK projects. A large share of demand is for tickets up to ₹75
            lakh. Premium projects above ₹3 crore also saw a sharp rise in interest.
          </p>
          <p>
            That split matters. Greater Noida West still carries the largest search share. Planned Greater Noida and
            newer townships carry buyers who want a settled sector or a different ticket.
          </p>
        </div>
      </section>

      <section id="west-demand" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Greater Noida West Buyer Demand
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Greater Noida West buyers are mostly looking for a project they can live in. Families want a 2 BHK or 3
            BHK. Working buyers want a drive toward Noida, Sector 62 and NH-24. In Sector 1, many of those shortlists
            include{" "}
            <Link href={SOBHA_RIVANA} className={LINK}>
              Sobha Rivana
            </Link>{" "}
            and{" "}
            <Link href={CRC_MAESTA} className={LINK}>
              CRC Maesta
            </Link>
            .
          </p>
          <p>
            Asking rates in Greater Noida West have been sitting near ₹9,000 per sq ft in late 2026. That is a belt
            signal, not a project quote. A premium Sector 1 tower can sit well above that band.
          </p>
          <p>
            Metro is still a future point here. The Aqua Line extension to Greater Noida West has been approved.
            Trains are not running on that stretch yet. Today the commute is still a road commute.
          </p>
          <p>
            If this belt fits your office, start with{" "}
            <Link href={PROPERTIES_GN_WEST} className={LINK}>
              properties in Greater Noida West
            </Link>
            . Then compare the gate, the possession date and the all-in cost.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_2}
            alt="Noida metro corridor at night on the Aqua Line route toward Greater Noida"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          The Aqua Line already serves Greater Noida. Greater Noida West still depends on the road today.
        </figcaption>
      </figure>

      <section id="planned-demand" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Greater Noida Buyer Demand in Planned Sectors
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Planned Greater Noida still holds buyers who want a settled sector. Pari Chowk, Alpha, Beta and Gamma
            already have markets, parks and a metro stop nearby. Knowledge Park draws people tied to colleges and
            offices.
          </p>
          <p>
            Newer pockets such as Zeta, Eta and Theta also showed strong search interest in the same quarter. Those
            sectors suit buyers who want a Greater Noida address and can wait for the area to fill in.
          </p>
          <p>
            Jaypee Greens sits at the premium end of Greater Noida. It is a different buy from a mid-segment West
            society. Compare it only if that ticket and that location match your brief.
          </p>
          <p>
            If you want the planned city first, look at{" "}
            <Link href={PROPERTIES_GN} className={LINK}>
              properties in Greater Noida
            </Link>
            . Keep Greater Noida West on a separate list so the commute stays clear.
          </p>
        </div>
      </section>

      <section id="compare-table" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Greater Noida West vs Greater Noida Comparison
        </h2>
        <p className="mb-6 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Use this as a first filter. The project you visit still matters more than the belt name.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#0f1112] text-white">
                <th className="px-4 py-3 font-medium">Factor</th>
                <th className="px-4 py-3 font-medium">Greater Noida West</th>
                <th className="px-4 py-3 font-medium">Greater Noida</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.factor} className="border-t border-gray-100">
                  <td className="px-4 py-3 font-medium text-foreground">{row.factor}</td>
                  <td className="px-4 py-3 text-gray-700">{row.west}</td>
                  <td className="px-4 py-3 text-gray-700">{row.greaterNoida}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="west-projects" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Sobha Rivana and CRC Maesta in Greater Noida West
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            When buyers talk about Greater Noida West, two Sector 1 projects come up often. One is{" "}
            <Link href={SOBHA_RIVANA} className={LINK}>
              Sobha Rivana
            </Link>
            . The other is{" "}
            <Link href={CRC_MAESTA} className={LINK}>
              CRC Maesta
            </Link>
            .
          </p>
          <p>
            Sobha Rivana is a Sobha project in Sector 1, Greater Noida West. It is registered on UP RERA as
            UPRERAPRJ313638. The project offers 3 BHK and 4 BHK apartments. Buyers look at it when they want a
            premium project close to the Noida side of the belt.
          </p>
          <p>
            CRC Maesta is a CRC Group project at GH-8A, Techzone IV, Sector 1, Greater Noida West. It is registered
            on UP RERA as UPRERAPRJ724518/07/2024. The project has five towers and 3 BHK and 3.5 BHK apartments. The
            registered completion date is 21 May 2029.
          </p>
          <p>
            Both projects sit in the same Sector 1 conversation. They are not the same buy. Compare layout, ticket,
            possession and the drive from each gate before you choose.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_3}
            alt="Sobha Rivana Greater Noida West elevation"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Sobha Rivana and CRC Maesta are Greater Noida West projects. Planned Greater Noida projects sit on a different grid.
        </figcaption>
      </figure>

      <section id="gn-projects" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Greater Noida Projects Buyers Also Compare
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Buyers who stay with planned Greater Noida often compare a shorter list of projects.{" "}
            <Link href={IRISH_ETA_1} className={LINK}>
              Irish ETA-1
            </Link>{" "}
            is a pre-launch in Sector ETA-1.{" "}
            <Link href={GODREJ_GBC} className={LINK}>
              Godrej Global Business City
            </Link>{" "}
            sits in the DMIC township.{" "}
            <Link href={SOBHA_AURUM} className={LINK}>
              Sobha Aurum
            </Link>{" "}
            is in Sector 36, Greater Noida.
          </p>
          <p>
            These projects are not Greater Noida West projects. Keep them on the Greater Noida side of the
            comparison. That way the metro, the drive and the possession date stay honest.
          </p>
        </div>
      </section>

      <section id="before-buy" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          What to Check Before You Choose a Belt
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>Pick the belt after four checks. Do them in this order.</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Drive from the project gate to your office at the hour you actually travel.</li>
            <li>Check UP RERA for the project name, registration and possession date.</li>
            <li>Read the all-in cost, including parking, club charges and GST.</li>
            <li>Visit two projects in the same belt before you decide.</li>
          </ul>
          <p>
            If you are still comparing apartment options across the city, use the listing pages built for that
            search. See{" "}
            <Link href={FLATS_GN} className={LINK}>
              flats for sale in Greater Noida
            </Link>
            . If your office is in Noida and you want to stay closer in, also look at{" "}
            <Link href={PROPERTIES_NOIDA} className={LINK}>
              properties in Noida
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="who-helps" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Greater Noida West and Greater Noida Property Search
        </h2>
        <div
          id="next-step"
          className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#CBB27A]/35 bg-gradient-to-b from-[#0f1112] via-[#12151a] to-[#0c0e10] shadow-lg"
        >
          <div className="flex items-start gap-3 border-b border-[#CBB27A]/25 bg-[#CBB27A]/12 px-4 py-4 sm:px-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0f1112] ring-1 ring-[#CBB27A]/40">
              <Building2 className="size-5 text-[#CBB27A]" aria-hidden />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#CBB27A]">
                Comparing Greater Noida West and Greater Noida?
              </p>
              <p className="mt-1 text-sm leading-snug text-white/70">
                Share your budget, workplace and possession timeline. We will help you shortlist projects by location,
                connectivity and current availability.
              </p>
            </div>
          </div>
          <div className="flex justify-center px-4 py-4 sm:px-5">
            <GreaterNoidaWestVsGreaterNoidaCtaPair direction="row" hero />
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 mb-14">
        <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Greater Noida West vs Greater Noida FAQs
        </h2>
        <SobhaRivanaFaqAccordion items={greaterNoidaWestVsGreaterNoidaFaqSchemaItems} />
      </section>
    </div>
  );
}
