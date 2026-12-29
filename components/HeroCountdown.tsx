"use client";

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
      className="relative flex min-h-[calc(100svh-5rem)] items-center justify-center overflow-hidden px-4 py-16 sm:px-6"
    >
      <div className="neon-grid-floor" aria-hidden="true" />

      <h1 className="sr-only">
        Countdown Tahun Baru {snapshot?.targetYear ?? ""} Waktu Indonesia
      </h1>

      <div
        role="timer"
        aria-label="Sisa waktu menuju tahun baru"
        className="relative z-10 grid w-full max-w-6xl grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4"
      >
        {UNITS.map((unit) => {
          const raw = snapshot ? snapshot[unit.key] : null;
          const value =
            raw === null
              ? "--"
              : unit.key === "days"
                ? String(raw).padStart(2, "0")
                : pad2(raw);

          return (
            <div
              key={unit.key}
              className={`card-3d-neon ${unit.tone} flex aspect-square flex-col items-center justify-center gap-3 p-6 sm:aspect-[4/5]`}
            >
              <span className="text-3d-neon text-6xl font-bold tracking-tight sm:text-7xl xl:text-8xl">
                {value}
              </span>
              <span className="text-xs tracking-[0.35em] text-muted sm:text-sm">
                {unit.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
