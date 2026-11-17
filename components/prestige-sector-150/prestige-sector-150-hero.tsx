"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { Award, Building2, IndianRupee, MapPin, Shield } from "lucide-react";
import {
  PRESTIGE_SECTOR_150_DEVELOPER,
  PRESTIGE_SECTOR_150_HERO_ALT,
  PRESTIGE_SECTOR_150_HERO_IMAGE,
} from "@/lib/prestige-sector-150-assets";

function SpecPill({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col rounded-xl border border-white/20 bg-black/35 px-3 py-2.5 shadow-lg backdrop-blur-md sm:rounded-2xl sm:px-4 sm:py-3">
      <div className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#CBB27A]/25 text-[#CBB27A] ring-1 ring-[#CBB27A]/35 sm:h-9 sm:w-9">
        {icon}
      </div>
      <p className="text-[9px] font-bold uppercase tracking-wider text-white/70">{label}</p>
      <div
        className="mt-0.5 text-xs font-bold leading-snug text-white sm:text-sm"
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        {children}
      </div>
    </div>
  );
}

export function PrestigeSector150Hero() {
  return (
    <section
      className="relative min-h-svh w-full overflow-hidden bg-[#161412]"
      aria-labelledby="prestige-sector-150-h1"
      data-site-hero
      data-hero-no-section-pad
    >
      <div className="absolute inset-0">
        <Image
          src={PRESTIGE_SECTOR_150_HERO_IMAGE}
          alt={PRESTIGE_SECTOR_150_HERO_ALT}
          fill
          className="object-cover"
          sizes="100vw"
          priority
          unoptimized
        />
        <div className="pointer-events-none absolute inset-0 bg-black/30" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161412]/75 via-[#161412]/25 to-[#161412]/35" />
      </div>

      <div className="pointer-events-none relative z-10 flex min-h-svh flex-col">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

        <div className="relative flex min-h-0 flex-1 flex-col px-4 pb-10 pt-[calc(var(--site-header-total,6rem)+0.75rem)] sm:px-6 sm:pb-12 sm:pt-[calc(7rem+var(--site-banner-h,0px))] md:px-10 lg:px-14">
          <div className="pointer-events-auto max-w-5xl text-left">
            <p
              className="text-sm font-semibold uppercase tracking-[0.28em] text-[#CBB27A] sm:text-base"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Pre-launch · Sector 150
            </p>
            <h1
              id="prestige-sector-150-h1"
              className="font-hero-display mt-2 font-semibold not-italic uppercase leading-[1.05] text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)]"
            >
              <span className="block text-[clamp(1.15rem,3.6vw,3.25rem)] tracking-[0.06em] sm:tracking-[0.1em]">
                Prestige Sector{"\u00A0"}150
              </span>
              <span className="mt-1 block text-[clamp(1.15rem,3.6vw,3.25rem)] tracking-[0.06em] sm:tracking-[0.1em]">
                Noida
              </span>
            </h1>
            <div className="mt-3 flex items-start gap-2">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#CBB27A]" aria-hidden />
              <p
                className="text-sm font-semibold text-white/95 drop-shadow sm:text-lg"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Noida Expressway · 2, 3 &amp; 4 BHK · Pre Launch
              </p>
            </div>
          </div>

          <div className="pointer-events-auto mt-auto flex w-full justify-start pt-10 sm:pt-12">
            <div className="grid w-full max-w-[min(100%,20rem)] grid-cols-2 gap-2 sm:max-w-2xl sm:grid-cols-4 sm:gap-3">
              <SpecPill label="Expected rate" icon={<IndianRupee className="h-4 w-4" aria-hidden />}>
                ₹18,500/sq ft*
              </SpecPill>
              <SpecPill label="RERA" icon={<Shield className="h-4 w-4" aria-hidden />}>
                Awaited
              </SpecPill>
              <SpecPill label="Configuration" icon={<Building2 className="h-4 w-4" aria-hidden />}>
                2 / 3 / 4 BHK
              </SpecPill>
              <SpecPill label="Developer" icon={<Award className="h-4 w-4" aria-hidden />}>
                {PRESTIGE_SECTOR_150_DEVELOPER}
              </SpecPill>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
