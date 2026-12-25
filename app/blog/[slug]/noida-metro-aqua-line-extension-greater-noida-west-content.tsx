import Image from "next/image";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { SobhaRivanaFaqAccordion } from "./sobha-rivana-faq-accordion";

const CONSULT = "/request-a-free-consultation";
const PROPERTIES_GN = "/properties-in-greater-noida-west";
const PROPERTIES_NOIDA = "/properties-in-noida";
const PROPERTIES_YE = "/properties-in-yamuna-expressway";
const SOBHA_RIVANA = "/properties-in-greater-noida-west/sobha-rivana";
const PANCHSHEEL_GREENS_2 = "/properties-in-greater-noida-west/panchsheel-greens-ii";
const ATS_DESTINAIRE = "/properties-in-greater-noida-west/ats-destinaire-sector-1-greater-noida-west";
const NIRALA_TRIO = "/properties-in-greater-noida-west/nirala-trio-sector-2-greater-noida-west";
const ELDECO_LA_VIDA = "/properties-in-greater-noida-west/eldeco-la-vida-bella-sector-12-greater-noida-west";
const GODREJ_MAJESTY = "/properties-in-greater-noida-west/godrej-majesty";
const IRISH_ETA_1 = "/properties-in-greater-noida/irish-eta-1-greater-noida";
const ACE_VERDE = "/properties-in-yamuna-expressway/ace-verde-sector-22a-yamuna-expressway";
const ACE_TERRA = "/properties-in-yamuna-expressway/ace-terra-sector-22d-yeida";

const VISUAL_1 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/metro_or_night_view.webp";
const VISUAL_2 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/blogs_hero_image/greater_noida_west_photography.webp";
const VISUAL_3 =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/webp/Infrastructure%20Developments%20Are%20Driving%20Property%20Prices2.webp";

const LINK = "font-medium text-[#8a7340] underline-offset-2 hover:underline";

const PROJECTS_TO_EXPLORE: { href: string; name: string; place: string }[] = [
  { href: SOBHA_RIVANA, name: "Sobha Rivana", place: "Sector 1" },
  { href: ATS_DESTINAIRE, name: "ATS Destinaire", place: "Sector 1" },
  { href: NIRALA_TRIO, name: "Nirala Trio", place: "Sector 2" },
  { href: ELDECO_LA_VIDA, name: "Eldeco La Vida Bella", place: "Sector 12" },
  { href: PANCHSHEEL_GREENS_2, name: "Panchsheel Greens 2", place: "Greater Noida West" },
  { href: GODREJ_MAJESTY, name: "Godrej Majesty", place: "Greater Noida West" },
  { href: IRISH_ETA_1, name: "Irish ETA-1", place: "Greater Noida" },
];

const STATION_ROWS: { station: string; location: string; check: string }[] = [
  {
    station: "Noida Sector 61",
    location: "Interchange with the Delhi Metro Blue Line.",
    check: "Connectivity towards Delhi and other parts of NCR.",
  },
  {
    station: "Noida Sector 70",
    location: "Located along the proposed corridor in Noida.",
    check: "Distance from nearby residential sectors and workplaces.",
  },
  {
    station: "Noida Sector 122",
    location: "Proposed station serving nearby residential and institutional areas.",
    check: "Actual road access from surrounding societies.",
  },
  {
    station: "Noida Sector 123",
    location: "Proposed station on the route towards Greater Noida West.",
    check: "Last-mile connectivity from nearby projects.",
  },
  {
    station: "Greater Noida Sector 4",
    location: "Proposed terminal station near the Gaur City and Gaur Chowk area.",
    check: "Distance from individual societies and traffic conditions.",
  },
];

export const noidaMetroAquaLineExtensionGreaterNoidaWestFaqSchemaItems: {
  question: string;
  answer: string;
}[] = [
  {
    question: "Is the Noida Metro Aqua Line extension to Greater Noida West approved?",
    answer:
      "Yes. The Union Cabinet approved the Noida Metro Aqua Line extension to Greater Noida West on 11 November 2026. The corridor runs 8.449 km from Noida Sector 51 to Greater Noida Sector 4. The estimated cost is ₹2,390 crore. There will be five elevated stations. NMRC said a civil contractor has been selected and work is expected to begin soon.",
  },
  {
    question: "What is the cost of the Aqua Line extension to Greater Noida West?",
    answer:
      "The cost of the Aqua Line extension to Greater Noida West is ₹2,390 crore, as cleared by the Union Cabinet. The route is 8.449 km, fully elevated, with five stations. Information and Broadcasting Minister Ashwini Vaishnaw said the work is planned over four years.",
  },
  {
    question: "Which stations are on the Aqua Line Greater Noida West extension?",
    answer:
      "The stations on the Aqua Line Greater Noida West extension are Noida Sector 61, Noida Sector 70, Noida Sector 122, Noida Sector 123, and Greater Noida Sector 4. All five are elevated. Noida Sector 61 is planned as an interchange with the Delhi Metro Blue Line.",
  },
  {
    question: "When will the Greater Noida West metro start running?",
    answer:
      "The Greater Noida West metro is not running yet. The Cabinet approval is dated 11 November 2026. Officials have spoken of about four years, with completion around 2031. NMRC has not published fares, first-train timings, or a passenger opening date. The corridor is a future development. Current commuting still depends on roads and the location of the home.",
  },
  {
    question: "How does the Aqua Line extension help property in Greater Noida West?",
    answer:
      "The Aqua Line extension helps property in Greater Noida West by adding a planned metro from Noida Sector 51 to Greater Noida Sector 4, with a Blue Line interchange at Sector 61. This is expected to improve public transport for Noida Extension and the Gaur Chowk belt once trains run. Prices should still be judged on the project, current road access, and the possession date.",
  },
  {
    question: "Is this the same Aqua Line that goes to Sector 148 and Greater Noida?",
    answer:
      "No. The existing Aqua Line already runs about 29.7 km from Noida Sector 51 to the Depot station in Greater Noida. It opened in January 2019 and includes Sector 148. The proposed ₹2,390 crore extension connects Sector 51 to Greater Noida Sector 4 and Greater Noida West. It is a separate corridor from the existing Aqua Line and from the Botanical Garden to Sector 142 and Depot to Boraki projects.",
  },
  {
    question: "Will I get a metro at my society gate in Greater Noida West?",
    answer:
      "No. You will not get a metro at every society gate in Greater Noida West. The last station on this corridor is Greater Noida Sector 4. Being named in the Cabinet note does not mean walking-distance access. Buyers should check the actual distance from the society's entrance to the proposed station.",
  },
  {
    question: "Can Celeste Abode help me buy a flat near the Aqua Line in Greater Noida West?",
    answer:
      "Yes. Celeste Abode can help you buy a flat near the Aqua Line in Greater Noida West. We compare residential projects by location, proximity to the proposed stations, current connectivity, and possession status. We also help buyers review RERA details and important property documents before a decision.",
  },
];

const CTA_SIZER_LABELS = ["Properties in Greater Noida West", "Book a free consultation"] as const;

const CTA_SIZER =
  "invisible col-start-1 row-start-1 block h-0 max-h-0 overflow-hidden whitespace-nowrap px-5 py-2.5 text-sm font-medium font-poppins";

export function NoidaMetroAquaLineExtensionGreaterNoidaWestCtaPair({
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
      {renderCell(PROPERTIES_GN, "Properties in Greater Noida West", "primary")}
      {renderCell(CONSULT, "Book a free consultation", "secondary")}
    </div>
  );
}

export function NoidaMetroAquaLineExtensionGreaterNoidaWestContent() {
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
            <a href="#aqua-line-extension" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Noida Metro Aqua Line Extension to Greater Noida West
            </a>
          </li>
          <li>
            <a href="#five-stations" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Aqua Line Extension Route, Stations and Blue Line Interchange
            </a>
          </li>
          <li>
            <a href="#property-greater-noida-west" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Greater Noida West Property and the Aqua Line Extension
            </a>
          </li>
          <li>
            <a href="#compare-table" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Aqua Line Extension Station Details
            </a>
          </li>
          <li>
            <a href="#who-helps" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Property Near the Aqua Line Extension Route
            </a>
          </li>
          <li>
            <a href="#faq" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Aqua Line Extension Greater Noida West FAQs
            </a>
          </li>
        </ol>
      </nav>

      <section id="lead" className="scroll-mt-24 mb-12">
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          On 11 November 2026 the Union Cabinet, chaired by Prime Minister Narendra Modi, approved the Noida Metro
          Aqua Line extension from Noida Sector 51 to Greater Noida Sector 4. The route is 8.449 km. The estimated
          cost is ₹2,390 crore. There will be five elevated stations. For residents of Greater Noida West and Noida
          Extension, the extension is an important step towards improved metro connectivity. The corridor is still in
          the development stage and is not yet operational.
        </p>
        <blockquote className="my-8 border-l-4 border-[#CBB27A] bg-gray-50 px-5 py-4 text-[15px] leading-relaxed text-gray-800 md:text-base">
          The metro is still a future development. Your daily commute today will depend on road connectivity and the
          location of your home.
        </blockquote>
      </section>

      <section id="aqua-line-extension" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Noida Metro Aqua Line Extension to Greater Noida West
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            NMRC currently operates the Aqua Line between Noida Sector 51 and the Depot Station in Greater Noida. The
            approximately 29.7 km corridor has been operational since January 2019 and serves several sectors of
            Noida and Greater Noida, including Sector 148.
          </p>
          <p>
            The proposed extension will connect Sector 51 to Greater Noida West, taking the Aqua Line beyond its
            existing route towards Greater Noida Sector 4, Gaur Chowk and Noida Extension. Once this corridor is
            operational, Noida and Greater Noida together are planned to have 71.878 km of active metro.
          </p>
          <p>
            The Greater Noida West extension is separate from two other Aqua Line projects: the 11.56 km Botanical
            Garden to Sector 142 corridor and the 2.60 km Depot Station to Boraki link. NMRC has said civil work on
            those stretches is in progress. The ₹2,390 crore Greater Noida West corridor is the one approved on 11
            November 2026.
          </p>
          <p>
            Minister Ashwini Vaishnaw said the new corridor is to be completed in four years. Officials speaking to
            newspapers have pointed to around 2031. NMRC said a civil contractor for this Greater Noida Sector 4
            extension has been selected, and construction is expected to begin soon. Fares and train timings have not
            been announced.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_1}
            alt="Noida metro at night along the Aqua Line corridor"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          The existing Aqua Line runs from Sector 51 towards Greater Noida. The approved extension is a separate
          stretch towards Greater Noida West.
        </figcaption>
      </figure>

      <section id="five-stations" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Aqua Line Extension Route, Stations and Blue Line Interchange
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            The five elevated stations are Noida Sector 61, Noida Sector 70, Noida Sector 122, Noida Sector 123, and
            Greater Noida Sector 4. The Cabinet note names an interchange at Noida Sector 61 with the Delhi Metro
            Blue Line. That interchange is expected to improve access from Greater Noida West towards Delhi and the
            wider NCR metro network, once the corridor is operational.
          </p>
          <p>
            The Cabinet note also lists residential, commercial and institutional areas expected to benefit from the
            corridor. These include Gaur City Mall, H&amp;S Mall, Blue Sapphire Mall at Greater Noida Sector 4, IKEA
            at Noida Sector 51, Anthurium Mall at Noida Sector 73, offices such as Tech Mahindra and TCL Tech at
            Noida Sector 60, Golden I at Greater Noida Sector 4, Delhi Public School at Sector 122, hospitals named
            in the note, Cleo County at Sector 122, and Gaur City 1 and 2 at Greater Noida Sector 4.
          </p>
          <p>
            The locations listed in the Cabinet note highlight the areas expected to benefit from the corridor.
            However, not every project will be within walking distance of a metro station. Buyers should check the
            actual distance from their society&apos;s entrance to the proposed station. Peak-hour traffic on Noida
            Extension roads remains the daily commute until trains run.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_2}
            alt="Greater Noida West housing and road grid"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Greater Noida West has seen significant residential development, while metro connectivity has remained
          limited. The proposed corridor aims to address that gap.
        </figcaption>
      </figure>

      <section id="property-greater-noida-west" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Greater Noida West Property and the Aqua Line Extension
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Greater Noida West offers a range of residential options across different sectors, budgets and
            configurations. Buyers exploring the area can compare projects based on location, possession timelines,
            current road connectivity and overall suitability. The Aqua Line extension does not change a tower that
            is already built. It adds a planned public-transport option once the trains run.
          </p>
          <p>
            Browse{" "}
            <Link href={PROPERTIES_GN} className={LINK}>
              properties in Greater Noida West
            </Link>{" "}
            to see current options on this side of the Expressway.
          </p>
          <div>
            <p className="mb-3 font-semibold text-foreground">Projects to explore in Greater Noida West</p>
            <ul className="list-disc space-y-2 pl-5">
              {PROJECTS_TO_EXPLORE.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={LINK}>
                    {item.name}
                  </Link>
                  {", "}
                  {item.place}
                </li>
              ))}
            </ul>
          </div>
          <p>
            If your workplace is along the Noida Expressway and you need metro connectivity today, explore{" "}
            <Link href={PROPERTIES_NOIDA} className={LINK}>
              properties in Noida
            </Link>
            . The existing Aqua Line station at Sector 148 continues to serve many Expressway commuters, while the
            proposed Greater Noida West extension is a separate corridor.
          </p>
          <p>
            Buyers considering the Yamuna Expressway for a longer hold can also explore{" "}
            <Link href={ACE_VERDE} className={LINK}>
              Ace Verde
            </Link>{" "}
            and{" "}
            <Link href={ACE_TERRA} className={LINK}>
              Ace Terra
            </Link>
            . See{" "}
            <Link href={PROPERTIES_YE} className={LINK}>
              Properties in Yamuna Expressway
            </Link>
            . The Yamuna Expressway and Greater Noida West are different markets with different infrastructure
            timelines. The Aqua Line extension approval should not be treated as a reason to invest in the Yamuna
            Expressway.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_3}
            alt="Greater Noida skyline and infrastructure that buyers weigh with metro news"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Compare the project, possession date and current road access. The metro remains a future addition until
          services begin.
        </figcaption>
      </figure>

      <section id="compare-table" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Aqua Line Extension Station Details
        </h2>
        <p className="mb-6 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          These are the five stations named for the ₹2,390 crore Aqua Line extension. Exact platform locations can
          still change during construction. Use the table as a route guide, then verify last-mile access from the
          society gate.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full min-w-[720px] text-left text-sm text-gray-700">
            <thead className="bg-[#0f1112] text-xs font-semibold uppercase tracking-wide text-white">
              <tr>
                <th className="px-4 py-3">Station</th>
                <th className="px-4 py-3">Connectivity / Location</th>
                <th className="px-4 py-3">What Buyers Should Check</th>
              </tr>
            </thead>
            <tbody>
              {STATION_ROWS.map((row) => (
                <tr key={row.station} className="border-t border-gray-200 odd:bg-white even:bg-gray-50/80">
                  <td className="px-4 py-3 align-top font-semibold text-gray-900">{row.station}</td>
                  <td className="px-4 py-3 align-top">{row.location}</td>
                  <td className="px-4 py-3 align-top">{row.check}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="who-helps" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Property Near the Aqua Line Extension Route
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Tell us your workplace, budget and preferred possession timeline. We help you compare residential
            projects in Greater Noida West based on their location, proximity to the proposed Aqua Line stations,
            current connectivity and possession status. We also help buyers review RERA details and important
            property documents before making a decision.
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
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#CBB27A]">
                Planning to buy a property in Greater Noida West?
              </p>
              <p className="mt-1 text-sm leading-snug text-white/70">
                Share your budget and workplace with us. We can help you compare suitable projects against the
                proposed Aqua Line route and their current connectivity.
              </p>
            </div>
          </div>
          <div className="flex justify-center px-4 py-4 sm:px-5">
            <NoidaMetroAquaLineExtensionGreaterNoidaWestCtaPair direction="row" hero />
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 mb-14">
        <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Aqua Line Extension Greater Noida West FAQs
        </h2>
        <SobhaRivanaFaqAccordion items={noidaMetroAquaLineExtensionGreaterNoidaWestFaqSchemaItems} />
      </section>
    </div>
  );
}
