import Image from "next/image";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { SobhaRivanaFaqAccordion } from "./sobha-rivana-faq-accordion";

const CONSULT = "/request-a-free-consultation";
const PROPERTIES_NOIDA = "/properties-in-noida";
const PROPERTIES_YE = "/properties-in-yamuna-expressway";
const PROPERTIES_GN = "/properties-in-greater-noida";
const PRATEEK_150 = "/properties-in-noida/prateek-sector-150-noida";
const ACE_150 = "/properties-in-noida/ace-sector-150-noida";
const PRESTIGE_150 = "/properties-in-noida/prestige-sector-150-noida";
const PRATEEK_CANARY = "/properties-in-noida/prateek-canary-sector-150-noida";

const ARTICLE_FOLDER =
  "https://pub-8b549a102c1947ddb8ca422febdbc1dd.r2.dev/280%20Crore%20Yamuna%20Pushta%20Road%20Blog";
const VISUAL_1 = `${ARTICLE_FOLDER}/280%20Crore%20Yamuna%20Pushta%20Road%20Blog_1.webp`;
const VISUAL_2 = `${ARTICLE_FOLDER}/280%20Crore%20Yamuna%20Pushta%20Road%20Blog_2.webp`;
const VISUAL_3 = `${ARTICLE_FOLDER}/280%20Crore%20Yamuna%20Pushta%20Road%20Blog_3.webp`;

const LINK = "font-medium text-[#8a7340] underline-offset-2 hover:underline";

const ROUTE_ROWS: { stretch: string; today: string; plan: string }[] = [
  {
    stretch: "Kalindi Kunj to Sector 135",
    today: "The existing Yamuna Pushta Road Noida stretch is about 11.5 km.",
    plan: "This stretch stays the start of the corridor. A separate ₹34 crore repair is already underway.",
  },
  {
    stretch: "Sector 135 to Sector 150",
    today: "An embankment is already in place along this gap.",
    plan: "The Yamuna Pushta Road extension would turn this stretch into a four-lane road through Sector 150.",
  },
  {
    stretch: "Sector 150 to Yamuna Expressway",
    today: "Most travel towards Greater Noida and Yamuna Expressway uses the main expressway.",
    plan: "The new road is planned to join Yamuna Expressway and add another route.",
  },
];

export const yamunaPushtaRoadExtensionFaqSchemaItems: {
  question: string;
  answer: string;
}[] = [
  {
    question: "What is the Yamuna Pushta Road extension?",
    answer:
      "The Yamuna Pushta Road extension is a planned 10 km four-lane road from Sector 135 to the Yamuna Expressway, via Sector 150. Noida Authority has approved ₹280 crore for the project.",
  },
  {
    question: "How much has Noida approved for the Yamuna Pushta Road extension?",
    answer:
      "Noida has approved ₹280 crore for the Yamuna Pushta Road extension. Officials said the Uttar Pradesh irrigation department will build the road, and Noida Authority will fund it.",
  },
  {
    question: "Where will the Yamuna Pushta Road extension run?",
    answer:
      "The Yamuna Pushta Road extension is planned from Sector 135 to the Yamuna Expressway, passing through Sector 150. Officials said it will run parallel to the Noida-Greater Noida Expressway.",
  },
  {
    question: "How does the Yamuna Pushta Road extension help Sector 135 and Sector 150?",
    answer:
      "The Yamuna Pushta Road extension starts at Sector 135 and passes through Sector 150 before it joins Yamuna Expressway. That can give both sectors another road link towards Greater Noida and the Yamuna Expressway corridor.",
  },
  {
    question: "When will work start on the Yamuna Pushta Road extension?",
    answer:
      "Noida Authority has said a tender for the Yamuna Pushta Road extension would be issued soon. The Uttar Pradesh irrigation department will build the road, and Noida Authority will fund it.",
  },
  {
    question: "How could the Yamuna Pushta Road extension affect property in Sector 150?",
    answer:
      "The Yamuna Pushta Road extension could support property interest in Sector 150 by adding another route towards Yamuna Expressway. Buyers still compare the project, the location, possession status and RERA papers.",
  },
  {
    question: "Is the ₹34 crore Pushta Road repair the same as this ₹280 crore plan?",
    answer:
      "No. The ₹34 crore work is a repair of the existing 11.5 km Yamuna Pushta Road from Kalindi Kunj to Sector 135. The ₹280 crore plan is the new 10 km extension from Sector 135 to Yamuna Expressway.",
  },
  {
    question: "Can Celeste Abode help if I am looking at Sector 150 or Yamuna Expressway?",
    answer:
      "Yes. Celeste Abode can help if you are looking at Sector 150 or Yamuna Expressway. We compare projects by location, connectivity, possession status and RERA papers, and we help you plan a site visit.",
  },
];

const CTA_SIZER_LABELS = ["Properties in Noida", "Book a free consultation"] as const;

const CTA_SIZER =
  "invisible col-start-1 row-start-1 block h-0 max-h-0 overflow-hidden whitespace-nowrap px-5 py-2.5 text-sm font-medium font-poppins";

export function YamunaPushtaRoadExtensionCtaPair({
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

export function YamunaPushtaRoadExtensionContent() {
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
            <a href="#road-project" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Yamuna Pushta Road Extension: ₹280 Crore Plan
            </a>
          </li>
          <li>
            <a href="#existing-road" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Yamuna Pushta Road Noida: Existing 11.5 km Stretch
            </a>
          </li>
          <li>
            <a href="#proposed-route" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Yamuna Pushta Road Project Route
            </a>
          </li>
          <li>
            <a href="#sector-benefit" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Sector 150 Noida Connectivity And Sector 135
            </a>
          </li>
          <li>
            <a href="#corridor-travel" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Noida Yamuna Expressway Connectivity
            </a>
          </li>
          <li>
            <a href="#projects" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Sector 150 Noida Projects Near The New Road
            </a>
          </li>
          <li>
            <a href="#who-helps" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Noida Infrastructure Development And Property Search
            </a>
          </li>
          <li>
            <a href="#faq" className="block py-0.5 transition-colors hover:text-[#CBB27A]">
              Yamuna Pushta Road Extension FAQs
            </a>
          </li>
        </ol>
      </nav>

      <section id="lead" className="scroll-mt-24 mb-12">
        <p className="text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Most drives from Noida towards Greater Noida still use one main road. That road is the Noida-Greater Noida
          Expressway. It fills up in the morning and again in the evening.
        </p>
        <p className="mt-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          Noida Authority has now approved ₹280 crore for a Yamuna Pushta Road extension. The plan is a 10 km four-lane
          road from Sector 135 to the Yamuna Expressway, passing through Sector 150.
        </p>
        <p className="mt-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          The approval is the news. The useful question is different. If this road is built, could Sector 150, Sector
          135 and the Yamuna Expressway get another way in and out?
        </p>
        <p className="mt-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          That is worth knowing if you are looking at{" "}
          <Link href={PROPERTIES_NOIDA} className={LINK}>
            properties in Sector 150 Noida
          </Link>
          . The new road is planned to pass through this sector before it meets Yamuna Expressway.
        </p>
        <blockquote className="my-8 border-l-4 border-[#CBB27A] bg-gray-50 px-5 py-4 text-[15px] leading-relaxed text-gray-800 md:text-base">
          Noida Authority has approved ₹280 crore for the Yamuna Pushta Road extension. Officials said a tender would
          be issued soon.
        </blockquote>
      </section>

      <section id="road-project" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Yamuna Pushta Road Extension: ₹280 Crore Plan
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            The Yamuna Pushta Road project extends a road that already runs beside the Yamuna. It is planned as a
            four-lane link from Sector 135 to Yamuna Expressway.
          </p>
          <p>
            Noida Authority has approved ₹280 crore for this work. Officials said the Uttar Pradesh irrigation
            department will build the road. Noida Authority will pay for it.
          </p>
          <p>
            Officials said the work will also strengthen the existing Yamuna embankment. That helps the river edge and
            the new road sit on the same stretch.
          </p>
          <p>
            Noida Authority general manager A.K. Arora said the extension will give an alternate route between Noida
            and Greater Noida. He also said a tender would be issued soon.
          </p>
        </div>
      </section>

      <section id="existing-road" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Yamuna Pushta Road Noida: Existing 11.5 km Stretch
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            The current Yamuna Pushta Road Noida stretch is about 11.5 km long. It starts near Okhla Barrage, close to
            Kalindi Kunj. It ends at Sector 135.
          </p>
          <p>
            Between Sector 135 and Sector 150, an embankment already exists. The new plan builds on that line and
            carries the road further towards Sector 150 and Yamuna Expressway.
          </p>
          <p>
            Noida Authority and the irrigation department are also repairing the existing 11.5 km road. That repair is
            a separate ₹34 crore job. The ₹280 crore approval is for the extension beyond Sector 135.
          </p>
          <p>
            If you already live or work on this side of the city, start with{" "}
            <Link href={PROPERTIES_NOIDA} className={LINK}>
              properties in Noida
            </Link>
            . The river road and the main expressway together shape daily travel on this belt.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_1}
            alt="Map of the Yamuna Pushta Road extension from Sector 135 to Yamuna Expressway via Sector 150"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          The existing Yamuna Pushta Road runs from Okhla Barrage to Sector 135. The proposed 10 km extension continues through Sector 150 to Yamuna Expressway.
        </figcaption>
      </figure>

      <section id="proposed-route" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Yamuna Pushta Road Project Route
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Officials said the new road will run parallel to the Noida-Greater Noida Expressway. It will pass through
            Sector 150. Then it will join the Yamuna Expressway.
          </p>
          <p>The planned length is 10 km. The route starts where the current Pushta Road ends, at Sector 135.</p>
          <p>
            Officials said people travelling from Kalindi Kunj and other parts of Noida could then reach Yamuna
            Expressway on this second road, alongside the existing expressway.
          </p>
        </div>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full min-w-[720px] text-left text-sm text-gray-700">
            <thead className="bg-[#0f1112] text-xs font-semibold uppercase tracking-wide text-white">
              <tr>
                <th className="px-4 py-3">Stretch</th>
                <th className="px-4 py-3">What Exists Today</th>
                <th className="px-4 py-3">What The Plan Says</th>
              </tr>
            </thead>
            <tbody>
              {ROUTE_ROWS.map((row) => (
                <tr key={row.stretch} className="border-t border-gray-200 odd:bg-white even:bg-gray-50/80">
                  <td className="px-4 py-3 align-top font-semibold text-gray-900">{row.stretch}</td>
                  <td className="px-4 py-3 align-top">{row.today}</td>
                  <td className="px-4 py-3 align-top">{row.plan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          A separate plan for a longer elevated road along the Yamuna is also under discussion. That is a different
          Noida infrastructure development plan from this ₹280 crore extension.
        </p>
      </section>

      <section id="sector-benefit" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Sector 150 Noida Connectivity And Sector 135
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Sector 135 Noida infrastructure is the starting point of the extension. The current river road ends here.
            The new stretch would carry that road forward from Sector 135.
          </p>
          <p>
            Sector 150 Noida connectivity is the clearer local story. The planned road passes through Sector 150 before
            it meets Yamuna Expressway. People living or working here could get another road option beside the main
            expressway.
          </p>
          <p>
            On a site visit, check how close the project gate is to this planned alignment. That tells you how useful
            the new road may be for daily travel.
          </p>
          <p>
            Buyers already compare{" "}
            <Link href={PRATEEK_150} className={LINK}>
              Prateek Sector 150
            </Link>{" "}
            and{" "}
            <Link href={ACE_150} className={LINK}>
              ACE Sector 150
            </Link>{" "}
            in this sector. Location, possession status and RERA papers remain part of that comparison.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_2}
            alt="Road beside the Yamuna with residential towers near the Yamuna Pushta Road corridor"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          The Yamuna Pushta Road corridor runs beside the river, with housing along this side of Noida.
        </figcaption>
      </figure>

      <section id="corridor-travel" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Noida Yamuna Expressway Connectivity
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Noida Yamuna Expressway connectivity today depends heavily on the Noida-Greater Noida Expressway and the
            roads that feed it. Traffic has grown with new housing and with travel towards Jewar.
          </p>
          <p>
            A second route beside the river can spread some of that traffic. Officials have said that is the aim of
            the Yamuna Pushta Road extension.
          </p>
          <p>
            For someone who works in Noida and travels towards Yamuna Expressway, another road adds a useful choice on
            a busy day.
          </p>
          <p>
            If your search is already on that side, compare{" "}
            <Link href={PROPERTIES_YE} className={LINK}>
              Properties in Yamuna Expressway
            </Link>
            . Better road links are one part of how buyers read this corridor.
          </p>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Sector 150 Noida Projects Near The New Road
        </h2>
        <div className="space-y-5 text-[15px] leading-[1.75] text-gray-700 md:text-base">
          <p>
            Sector 150 is the sector named on the Yamuna Pushta Road project route. Buyers looking here often compare a
            short list of projects.
          </p>
          <p>
            Start with Prateek Sector 150. Then look at ACE Sector 150.{" "}
            <Link href={PRESTIGE_150} className={LINK}>
              Prestige Sector 150 Noida
            </Link>{" "}
            is another residential development in Sector 150.{" "}
            <Link href={PRATEEK_CANARY} className={LINK}>
              Prateek Canary
            </Link>{" "}
            is one more option among residential projects in Sector 150.
          </p>
          <p>
            These projects sit in the sector the new road is planned to cross. A site visit still helps you compare
            layout, possession and the drive from each gate.
          </p>
          <p>
            Greater Noida sits further along the same wider corridor. If you are comparing across the expressway, you
            can also look at{" "}
            <Link href={PROPERTIES_GN} className={LINK}>
              properties in Greater Noida
            </Link>
            . Sector 150 and Sector 135 stay closest to this road plan.
          </p>
        </div>
      </section>

      <figure className="my-12 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={VISUAL_3}
            alt="Residential towers beside a wide expressway on the Noida and Yamuna Expressway corridor"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
            unoptimized
          />
        </div>
        <figcaption className="border-t border-gray-100 bg-white/90 px-4 py-3 text-center text-xs font-medium text-gray-600 md:text-sm">
          Sector 150 projects sit along the expressway belt that the new road is planned to support.
        </figcaption>
      </figure>

      <section id="who-helps" className="scroll-mt-24 mb-14">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Noida Infrastructure Development And Property Search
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
                Looking at Sector 150 or Yamuna Expressway?
              </p>
              <p className="mt-1 text-sm leading-snug text-white/70">
                Share your budget, workplace and possession timeline. We will help you shortlist projects by location,
                connectivity and current availability.
              </p>
            </div>
          </div>
          <div className="flex justify-center px-4 py-4 sm:px-5">
            <YamunaPushtaRoadExtensionCtaPair direction="row" hero />
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 mb-14">
        <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Yamuna Pushta Road Extension FAQs
        </h2>
        <SobhaRivanaFaqAccordion items={yamunaPushtaRoadExtensionFaqSchemaItems} />
      </section>
    </div>
  );
}
