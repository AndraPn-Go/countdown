"use client";

import { INDONESIA_ZONE_LIST } from "@/lib/indonesia-time";
import { useCountdown } from "@/components/countdown-context";

interface ZoneSwitcherProps {
  className?: string;
}

export default function ZoneSwitcher({ className = "" }: ZoneSwitcherProps) {
  const { zone, setZone } = useCountdown();

  return (
    <div
      role="group"
      aria-label="Pilih zona waktu"
      className={`flex items-center gap-2 ${className}`}
    >
      {INDONESIA_ZONE_LIST.map((item) => {
        const isActive = item.id === zone;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => setZone(item.id)}
            className={`btn-3d-neon ${
              isActive ? "tone-4" : "tone-1 opacity-70 hover:opacity-100"
            } px-3 py-1.5 text-xs font-bold tracking-wider`}
          >
            {item.id}
          </button>
        );
      })}
    </div>
  );
}
