import Image from "next/image";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { SobhaRivanaFaqAccordion } from "./sobha-rivana-faq-accordion";

const CONSULT = "/request-a-free-consultation";
const PROPERTIES_GN = "/properties-in-greater-noida-west";
const SOBHA_RIVANA = "/properties-in-greater-noida-west/sobha-rivana";
const ATS_DESTINAIRE = "/properties-in-greater-noida-west/ats-destinaire-sector-1-greater-noida-west";
const NIRALA_TRIO = "/properties-in-greater-noida-west/nirala-trio-sector-2-greater-noida-west";
const ELDECO_LA_VIDA = "/properties-in-greater-noida-west/eldeco-la-vida-bella-sector-12-greater-noida-west";
const NIRALA_ESTATE = "/properties-in-greater-noida-west/nirala-estate-techzone-4-greater-noida-west";
const PANCHSHEEL_GREENS_2 = "/properties-in-greater-noida-west/panchsheel-greens-ii";

const ARTICLE_FOLDER =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/BLOG%3A%20Greater%20Noida%20West%20to%20Get%203%20New%20Underpasses";
const VISUAL_1 = `${ARTICLE_FOLDER}/Greater%20Noida%20West%20to%20Get%203%20New%20Underpasses_1.webp`;
const VISUAL_2 = `${ARTICLE_FOLDER}/Greater%20Noida%20West%20to%20Get%203%20New%20Underpasses_2.webp`;

const LINK = "font-medium text-[#8a7340] underline-offset-2 hover:underline";

const PROJECTS: { href: string; name: string; place: string }[] = [
  { href: SOBHA_RIVANA, name: "Sobha Rivana", place: "Sector 1" },
  { href: ATS_DESTINAIRE, name: "ATS Destinaire", place: "Sector 1" },
  { href: NIRALA_TRIO, name: "Nirala Trio", place: "Sector 2" },
  { href: ELDECO_LA_VIDA, name: "Eldeco La Vida Bella", place: "Sector 12" },
  { href: NIRALA_ESTATE, name: "Nirala Estate", place: "Techzone 4" },
  { href: PANCHSHEEL_GREENS_2, name: "Panchsheel Greens 2", place: "Greater Noida West" },
];

const UNDERPASS_ROWS: { location: string; nearby: string; benefit: string }[] = [
  {
    location: "Rise Police Chowki",
    nearby: "Sector 1, Sector 2, Bisrakh and nearby residential areas",
    benefit: "Could improve traffic movement around these sectors if the underpass is built.",
  },
  {
    location: "Panchmukhi Hanuman Temple roundabout",
    nearby: "Techzone 4, Bisrakh and nearby residential areas",
    benefit: "May help improve traffic movement around this roundabout and adjoining housing.",
  },
  {
    location: "Tilpata roundabout",
    nearby: "Surajpur, Dadri, Greater Noida West and nearby industrial areas",
    benefit: "Could ease peak-hour movement at a junction that also carries industrial traffic.",
  },
];

export const greaterNoidaWest3NewUnderpassesFaqSchemaItems: {
  question: string;
  answer: string;
}[] = [
  {
    question: "Is Greater Noida West getting three new underpasses?",
    answer:
      "Greater Noida West is not getting three new underpasses as approved construction yet. The Greater Noida Industrial Development Authority (GNIDA) has surveyed three locations, prepared proposals and submitted them for further approval. The next step is expected to be in-principle approval, after which detailed project reports (DPRs) can be prepared. Construction has not been approved.",
  },
  {
    question: "Where are the three proposed Greater Noida West underpasses?",
    answer:
      "The three proposed Greater Noida West underpasses are near Rise Police Chowki, the Panchmukhi Hanuman Temple roundabout and Tilpata roundabout. GNIDA named these locations after completing surveys.",
  },
  {
    question: "Have the three Greater Noida West underpasses been approved?",
    answer:
      "No. The three Greater Noida West underpasses have not been granted in-principle approval for construction. GNIDA General Manager (Projects) A.K. Singh said the proposals have been prepared and will be examined. DPRs, cost estimates and construction dates have not been announced.",
  },
  {
    question: "When will the Greater Noida West underpasses open?",
    answer:
      "GNIDA has not announced an opening date for the three proposed Greater Noida West underpasses. No construction start date, contractor or budget has been published. Any timeline before DPR and approval would be speculation.",
  },
  {
    question: "Is the Gaur Chowk underpass one of the three new underpasses?",
    answer:
      "No. The Gaur Chowk underpass is a separate project. It was scheduled for trial operations in November 2026. The three new proposals at Rise Police Chowki, the Hanuman Temple roundabout and Tilpata remain at the planning stage.",
  },
  {
    question: "Will the three underpasses increase property prices in Greater Noida West?",
    answer:
      "There is no confirmed basis to say the three proposed underpasses will increase property prices in Greater Noida West. The projects are still proposals. Final alignments, costs and completion dates are not known. Property decisions should rest on the project, possession status and current road access, not on unbuilt junctions.",
  },
  {
    question: "Which areas of Greater Noida West could be affected?",
    answer:
      "The Rise Police Chowki proposal has been discussed in relation to Sector 1, Sector 2 and Bisrakh. The Hanuman Temple roundabout proposal has been discussed in relation to Techzone 4 and Bisrakh. The Tilpata proposal has been discussed in relation to Surajpur, Dadri, Greater Noida West and nearby industrial traffic. These are nearby areas, not confirmed walking distances from any society.",
  },
  {
    question: "Can Celeste Abode help if I am buying a property in Greater Noida West?",
    answer:
      "Yes. Celeste Abode can help if you are buying a property in Greater Noida West. We compare projects by location, current road connectivity, possession status and RERA registration, along with other important property documents. Proposed underpasses are treated as future infrastructure, not as part of the current road network.",
  },
];

const CTA_SIZER_LABELS = ["Properties in Greater Noida West", "Book a free consultation"] as const;

const CTA_SIZER =
  "invisible col-start-1 row-start-1 block h-0 max-h-0 overflow-hidden whitespace-nowrap px-5 py-2.5 text-sm font-medium font-poppins";

export function GreaterNoidaWest3NewUnderpassesCtaPair({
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

export function GreaterNoidaWest3NewUnderpassesContent() {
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
            <a href="#three-underpasses" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Greater Noida West Underpasses: Three Proposed Locations
            </a>
          </li>
          <li>
            <a href="#locations" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Greater Noida West Underpass Locations
            </a>
          </li>
          <li>
            <a href="#gaur-chowk" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Greater Noida West Underpasses and Gaur Chowk
            </a>
          </li>
          <li>
            <a href="#property" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Greater Noida West Property and the Proposed Underpasses
            </a>
          </li>
          <li>
            <a href="#who-helps" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Finding Property in Greater Noida West
            </a>
          </li>
          <li>
            <a href="#faq" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Greater Noida West Underpass FAQs
            </a>
          </li>
        </ol>
      </nav>

      <section id="lead" className="scroll-mt-24 mb-12">
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          GNIDA is planning three new underpasses in Greater Noida West to ease traffic congestion at key junctions.
          Surveys have been completed at Rise Police Chowki, the Panchmukhi Hanuman Temple roundabout and Tilpata
          roundabout, and proposals have been submitted for further approval.
        </p>
        <blockquote className="my-8 border-l-4 border-[#CBB27A] bg-gray-50 px-5 py-4 text-[15px] leading-relaxed text-gray-800 md:text-base">
          The underpasses are still at the proposal stage. Approval, project costs and construction timelines have not
          yet been announced.
        </blockquote>
      </section>

      <section id="three-underpasses" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Greater Noida West Underpasses: Three Proposed Locations
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            GNIDA General Manager (Projects) A.K. Singh said the proposals would be reviewed before further action.
            The next steps are expected to include in-principle approval and preparation of a Detailed Project Report
            (DPR).
          </p>
          <p>
            Surveys have examined traffic movement, congestion during peak hours and future traffic demand. The
            project costs, final designs, construction dates and completion timelines have not yet been announced.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_1}
            alt="Greater Noida West residential towers and road grid"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Greater Noida West's growing residential areas and busy junctions highlight the need for better traffic
          connectivity.
        </figcaption>
      </figure>

      <section id="locations" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Greater Noida West Underpass Locations
        </h2>
        <p className="mb-6 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Nearby areas listed here are those discussed with the proposals. They are not confirmed walking distances
          from any society.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full min-w-[720px] text-left text-sm text-gray-700">
            <thead className="bg-[#0f1112] text-xs font-semibold uppercase tracking-wide text-white">
              <tr>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Nearby Areas</th>
                <th className="px-4 py-3">Potential Traffic Benefit</th>
              </tr>
            </thead>
            <tbody>
              {UNDERPASS_ROWS.map((row) => (
                <tr key={row.location} className="border-t border-gray-200 odd:bg-white even:bg-gray-50/80">
                  <td className="px-4 py-3 align-top font-semibold text-gray-900">{row.location}</td>
                  <td className="px-4 py-3 align-top">{row.nearby}</td>
                  <td className="px-4 py-3 align-top">{row.benefit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Status of all three proposals: Surveys have been completed and proposals submitted. They are awaiting
          further approval. DPRs, project costs and construction timelines have not yet been announced.
        </p>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_2}
            alt="Greater Noida roads and housing that commuters use at peak hours"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Tilpata carries traffic from Surajpur, Dadri, Greater Noida West and nearby industrial areas. Peak-hour
          congestion remains a concern.
        </figcaption>
      </figure>

      <section id="gaur-chowk" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Greater Noida West Underpasses and Gaur Chowk
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            The Gaur Chowk underpass is a separate project and is already at a more advanced stage. It was scheduled
            for trial operations in November 2026. Unlike the three newly proposed underpasses, the Gaur Chowk
            project had already progressed towards opening.
          </p>
        </div>
      </section>

      <section id="property" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Greater Noida West Property and the Proposed Underpasses
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Greater Noida West, also called Noida Extension, already has a large stock of 2, 3 and 4 BHK housing
            across Sector 1, Sector 2, Sector 12, Techzone 4 and nearby sectors. Daily commuting still depends on
            existing roads and junctions. If approved and constructed, the proposed underpasses could improve road
            connectivity in these areas. They are not part of the current road network yet.
          </p>
          <p>
            Buyers comparing homes in this belt can start with{" "}
            <Link href={PROPERTIES_GN} className={LINK}>
              properties in Greater Noida West
            </Link>
            . Location, possession status and the current drive to work remain the practical checks.
          </p>
          <div>
            <p className="mb-3 font-semibold text-foreground">Projects in Greater Noida West to compare</p>
            <ul className="list-disc space-y-2 pl-5">
              {PROJECTS.map((item) => (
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
        </div>
      </section>

      <section id="who-helps" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Finding Property in Greater Noida West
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
                Looking for a home in Greater Noida West?
              </p>
              <p className="mt-1 text-sm leading-snug text-white/70">
                Share your budget, workplace and preferred possession timeline. We will help you shortlist projects
                based on location, connectivity and current availability.
              </p>
            </div>
          </div>
          <div className="flex justify-center px-4 py-4 sm:px-5">
            <GreaterNoidaWest3NewUnderpassesCtaPair direction="row" hero />
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 mb-14">
        <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Greater Noida West Underpass FAQs
        </h2>
        <SobhaRivanaFaqAccordion items={greaterNoidaWest3NewUnderpassesFaqSchemaItems} />
      </section>
    </div>
  );
}
