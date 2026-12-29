"use client";

import { useMemo } from "react";
import Link from "next/link";
import { INDONESIA_ZONE_LIST, getZoneTimeSnapshot } from "@/lib/indonesia-time";
import { useCountdown } from "@/components/countdown-context";
import { NAV_LINKS } from "@/components/Navbar";

export default function Footer() {
  const { nowMs, snapshot } = useCountdown();

  const zoneClocks = useMemo(
    () =>
      INDONESIA_ZONE_LIST.map((zone) => ({
        zone,
        clock:
          nowMs !== null
            ? getZoneTimeSnapshot(nowMs, zone.id).formattedClock
            : "--:--:--",
      })),
    [nowMs]
  );

  return (
    <footer className="relative z-10 border-t border-neon-1/25 bg-surface/80 backdrop-blur-md">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div className="space-y-3">
          <p className="flex items-center gap-2.5 text-sm font-bold tracking-widest">
            <span className="h-2.5 w-2.5 rounded-full bg-neon-3 animate-neon-pulse" />
            <span className="text-3d-neon tone-1">ID</span>
            <span className="text-muted">{"//"}</span>
            <span className="text-foreground">COUNTDOWN</span>
          </p>
          <p className="max-w-xs text-xs leading-relaxed text-muted">
            Hitung mundur tahun baru mengikuti waktu Indonesia: WIB, WITA, dan WIT.
          </p>
        </div>

        <nav aria-label="Navigasi footer">
          <p className="mb-3 text-[11px] tracking-[0.3em] text-neon-4">NAVIGASI</p>
          <ul className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs text-muted transition-colors hover:text-neon-1"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 text-[11px] tracking-[0.3em] text-neon-4">JAM SEKARANG</p>
          <ul className="space-y-2">
            {zoneClocks.map(({ zone, clock }) => (
              <li
                key={zone.id}
                className="flex items-center justify-between rounded border border-white/10 bg-black/25 px-3 py-1.5 text-xs"
              >
                <span className="text-muted">
                  {zone.id} <span className="text-muted/60">{zone.utcLabel}</span>
                </span>
                <span className="font-bold text-neon-1">{clock}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-[11px] text-muted sm:flex-row sm:px-6">
          <span>© {snapshot?.currentYear ?? 2026} ID//COUNTDOWN</span>
          <span>Next.js · TypeScript · Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
