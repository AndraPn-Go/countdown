"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const NAV_LINKS = [
  { href: "/", label: "Countdown" },
  { href: "/timer", label: "Timer" },
  { href: "/stopwatch", label: "Stopwatch" },
  { href: "/alarm", label: "Alarm" },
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
  const pathname = usePathname();

  return (
    <header className="pointer-events-none sticky top-0 z-50 px-3 pt-4 sm:px-6">
      <div className="navbar-melt pointer-events-auto mx-auto w-full max-w-6xl">
        <nav
          aria-label="Navigasi utama"
          className="card-3d-neon tone-1 navbar-pill flex min-h-16 items-center justify-center px-5 py-2 backdrop-blur-md sm:px-7"
        >
          <ul className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className="nav-link-flash block rounded-full px-3 py-2 text-xs tracking-wider sm:px-4 sm:text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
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
    </header>
  );
}
