"use client";

import { useState, type CSSProperties } from "react";
import { useCountdown } from "@/components/countdown-context";
import ZoneSwitcher from "@/components/ZoneSwitcher";

export const NAV_LINKS = [
  { href: "#countdown", label: "Countdown" },
  { href: "#progres", label: "Progres" },
  { href: "#zona", label: "Zona Waktu" },
  { href: "#tentang", label: "Tentang" },
] as const;

interface Drip {
  x: number; // posisi horizontal (%)
  w: number; // lebar lelehan (px)
  h: number; // panjang normal (px)
  hHover: number; // panjang saat hover (px)
  d: number; // delay (ms)
  falls?: boolean; // menjatuhkan tetesan saat hover
}

const DRIPS: Drip[] = [
  { x: 10, w: 10, h: 10, hHover: 26, d: 0 },
  { x: 17, w: 16, h: 24, hHover: 54, d: 80, falls: true },
  { x: 25, w: 9, h: 8, hHover: 22, d: 160 },
  { x: 33, w: 14, h: 18, hHover: 42, d: 40 },
  { x: 42, w: 20, h: 30, hHover: 66, d: 120, falls: true },
  { x: 50, w: 11, h: 12, hHover: 32, d: 200 },
  { x: 58, w: 17, h: 22, hHover: 50, d: 60 },
  { x: 66, w: 9, h: 10, hHover: 26, d: 180 },
  { x: 74, w: 15, h: 20, hHover: 46, d: 100, falls: true },
  { x: 82, w: 12, h: 14, hHover: 34, d: 20 },
  { x: 89, w: 9, h: 8, hHover: 20, d: 140 },
];

function dripStyle(drip: Drip): CSSProperties {
  return {
    "--x": `${drip.x}%`,
    "--w": `${drip.w}px`,
    "--h": `${drip.h}px`,
    "--h-hover": `${drip.hHover}px`,
    "--d": `${drip.d}ms`,
  } as CSSProperties;
}

export default function Navbar() {
  const { zone, snapshot } = useCountdown();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="pointer-events-none sticky top-0 z-50 px-3 pt-4 sm:px-6">
      <div className="navbar-melt pointer-events-auto mx-auto w-full max-w-6xl">
        <nav
          aria-label="Navigasi utama"
          className="card-3d-neon tone-1 navbar-pill flex h-16 items-center justify-between gap-4 pl-5 pr-3 backdrop-blur-md sm:pl-7"
        >
          <a
            href="#countdown"
            className="flex items-center gap-2.5 text-sm font-bold tracking-widest"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-neon-3 animate-neon-pulse" />
            <span className="text-3d-neon tone-1">ID</span>
            <span className="text-muted">{"//"}</span>
            <span className="text-foreground">COUNTDOWN</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3 py-2 text-xs tracking-wider text-muted transition-colors hover:text-neon-1"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border border-neon-1/30 bg-neon-1/5 px-3 py-1 text-xs text-neon-1 lg:inline-block">
              {snapshot ? `${snapshot.formattedClock} ${zone}` : `--:--:-- ${zone}`}
            </span>

            <ZoneSwitcher className="hidden sm:flex" />

            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Tutup menu" : "Buka menu"}
              onClick={() => setIsOpen((open) => !open)}
              className="btn-3d-neon tone-1 h-10 w-10 rounded-full! md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 h-0.5 w-4 bg-current transition-transform ${
                    isOpen ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-0.5 w-4 bg-current transition-opacity ${
                    isOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 h-0.5 w-4 bg-current transition-transform ${
                    isOpen ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>

        {/* Lelehan es krim di bawah pill navbar */}
        <div className="melt-drips" aria-hidden="true">
          <span className="melt-lip" />
          {DRIPS.map((drip) => (
            <span
              key={drip.x}
              className={`melt-drip ${drip.falls ? "melt-drip--falls" : ""}`}
              style={dripStyle(drip)}
            />
          ))}
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-menu"
          className="card-3d-neon tone-1 pointer-events-auto mx-auto mt-14 w-full max-w-6xl p-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm tracking-wider text-muted transition-colors hover:text-neon-1"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ZoneSwitcher className="mt-4 sm:hidden" />
        </div>
      )}
    </header>
  );
}
