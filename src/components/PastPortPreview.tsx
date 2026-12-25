"use client";

import { useState } from "react";

interface EraEntry {
  year: "1453" | "1789" | "1923";
  periodTitle: string;
  atmosphere: string;
  pinPosition: { top: string; left: string };
}

const ISTANBUL_ERAS: EraEntry[] = [
  {
    year: "1453",
    periodTitle: "Imperial Transition · Historic Peninsula",
    atmosphere:
      "Stone ramparts echo with maritime trade along the Golden Horn as artisans, scholars, and new covered bazaars reshape the crossroads of two continents.",
    pinPosition: { top: "54%", left: "44%" },
  },
  {
    year: "1789",
    periodTitle: "Bosphorus Salon & Reform Currents",
    atmosphere:
      "Timber yalı mansions mirror lantern light across the strait while coffeehouses hum with cartographers, travelers, and early modern print culture.",
    pinPosition: { top: "38%", left: "58%" },
  },
  {
    year: "1923",
    periodTitle: "Rise of the Republic",
    atmosphere:
      "Trams chime past neoclassical arcades and bustling ferry piers, blending centuries of layered skyline with the civic pulse of a new era.",
    pinPosition: { top: "46%", left: "52%" },
  },
];

export default function PastPortPreview() {
  const [selectedYear, setSelectedYear] = useState<EraEntry["year"]>("1453");
  const currentEra =
    ISTANBUL_ERAS.find((era) => era.year === selectedYear) ?? ISTANBUL_ERAS[0];

  return (
    <div className="w-full overflow-hidden rounded-[4px] border border-[#0B4F63] bg-[#063B4B] p-5 text-[#F6F4EF] shadow-[0_1px_2px_rgba(6,59,75,0.14)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D8E5E8]">
        <span>ERA DISCOVERY PREVIEW</span>
        <span className="tabular-nums text-[#A9C7CF]">
          41.0082° N, 28.9784° E
        </span>
      </div>

      <div
        aria-hidden="true"
        className="relative mt-4 h-36 w-full overflow-hidden rounded-[2px] border border-white/15 bg-[#05313F]"
      >
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(246,244,239,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(246,244,239,0.28) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <svg
          viewBox="0 0 360 144"
          fill="none"
          className="absolute inset-0 h-full w-full opacity-35"
          preserveAspectRatio="none"
        >
          <path
            d="M0 108 C 68 96, 110 74, 154 78 C 194 82, 224 44, 272 28 C 306 16, 332 10, 360 6"
            stroke="#9FD0DC"
            strokeWidth="1.25"
            strokeDasharray="3 4"
          />
          <path
            d="M0 124 C 82 114, 134 94, 184 98 C 230 102, 266 64, 360 44"
            stroke="#F6F4EF"
            strokeWidth="0.75"
            strokeOpacity="0.4"
          />
        </svg>

        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
          style={{
            top: currentEra.pinPosition.top,
            left: currentEra.pinPosition.left,
          }}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F6F4EF]/40 bg-[#F6F4EF]/10">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F6F4EF] shadow-[0_0_0_4px_rgba(246,244,239,0.2)]" />
          </span>
        </div>

        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] text-[#CFE0E5]">
          <span className="truncate">İSTANBUL</span>
          <span className="shrink-0 tabular-nums text-[#F6F4EF]">
            {currentEra.year}
          </span>
        </div>
      </div>

      <div
        role="group"
        aria-label="Select historical era for Istanbul"
        className="mt-4 grid grid-cols-3 gap-2"
      >
        {ISTANBUL_ERAS.map((era) => {
          const isActive = era.year === selectedYear;
          return (
            <button
              key={era.year}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedYear(era.year)}
              className={`cursor-pointer rounded-[3px] border px-3 py-2 font-mono text-xs tabular-nums tracking-[0.12em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F4EF] ${
                isActive
                  ? "border-[#F6F4EF] bg-[#F6F4EF] font-semibold text-[#063B4B]"
                  : "border-white/20 bg-white/5 text-[#E4EFF2] hover:border-white/45 hover:bg-white/12 hover:text-white"
              }`}
            >
              {era.year}
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="mt-4 min-h-[104px] border-t border-white/15 pt-4 transition-opacity duration-200"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A9C7CF]">
          {currentEra.periodTitle}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#EEF4F6]">
          {currentEra.atmosphere}
        </p>
      </div>
    </div>
  );
}
