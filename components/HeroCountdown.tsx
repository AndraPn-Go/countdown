"use client";

import { Fragment } from "react";
import { pad2 } from "@/lib/indonesia-time";
import { useCountdown } from "@/components/countdown-context";

type ToneClass = "tone-1" | "tone-4";

interface UnitConfig {
  key: "days" | "hours" | "minutes" | "seconds";
  label: string;
  tone: ToneClass;
}

const UNITS: UnitConfig[] = [
  { key: "days", label: "HARI", tone: "tone-1" },
  { key: "hours", label: "JAM", tone: "tone-1" },
  { key: "minutes", label: "MENIT", tone: "tone-1" },
  { key: "seconds", label: "DETIK", tone: "tone-4" },
];

export default function HeroCountdown() {
  const { snapshot } = useCountdown();

  return (
    <section
      id="countdown"
      className="relative flex min-h-[calc(100svh-5rem)] items-center justify-center px-4 pb-16 pt-20 sm:px-6"
    >
      <h1 className="sr-only">
        Countdown Tahun Baru {snapshot?.targetYear ?? ""} Waktu Indonesia
      </h1>

      <div
        role="timer"
        aria-label="Sisa waktu menuju tahun baru"
        className="relative z-10 grid w-full max-w-7xl grid-cols-2 place-items-center gap-x-8 gap-y-10 contain-layout md:flex md:items-start md:justify-center md:gap-4 lg:gap-6"
      >
        {UNITS.map((unit, index) => {
          const raw = snapshot ? snapshot[unit.key] : null;
          const value =
            raw === null
              ? "--"
              : unit.key === "days"
                ? String(raw).padStart(2, "0")
                : pad2(raw);

          return (
            <Fragment key={unit.key}>
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="text-3d-neon tone-1 hidden select-none text-[clamp(3.25rem,8vw,7.5rem)] font-bold leading-none opacity-65 md:inline-block"
                >
                  :
                </span>
              )}
              <div className="flex flex-col items-center justify-center text-center">
                <span
                  className={`text-3d-neon ${unit.tone} text-[clamp(4rem,10vw,9.5rem)] font-bold leading-none tracking-tight`}
                >
                  {value}
                </span>
                <span className="mt-3 text-xs tracking-[0.38em] text-muted sm:mt-4 sm:text-sm">
                  {unit.label}
                </span>
              </div>
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
