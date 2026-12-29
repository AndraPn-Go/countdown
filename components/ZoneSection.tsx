"use client";

import {
  INDONESIA_ZONE_LIST,
  getZoneTimeSnapshot,
  pad2,
} from "@/lib/indonesia-time";
import { useCountdown } from "@/components/countdown-context";
import SectionHeading from "@/components/SectionHeading";

export default function ZoneSection() {
  const { zone, setZone, nowMs } = useCountdown();

  return (
    <section id="zona" className="px-4 py-20 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="02 // ZONA WAKTU"
          title="Tiga zona, tiga detik pergantian"
          description="WIT menyambut tahun baru lebih dulu, disusul WITA satu jam kemudian, lalu WIB. Klik salah satu kartu untuk menjadikannya acuan countdown utama."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {INDONESIA_ZONE_LIST.map((item) => {
            const snap = nowMs !== null ? getZoneTimeSnapshot(nowMs, item.id) : null;
            const isActive = item.id === zone;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setZone(item.id)}
                className={`card-3d-neon ${isActive ? "tone-4" : "tone-1"} p-6 text-left`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-3d-neon text-2xl font-bold tracking-wider">
                    {item.id}
                  </span>
                  <span className="rounded border border-white/20 px-2 py-0.5 text-[11px] text-muted">
                    {item.utcLabel}
                  </span>
                </div>

                <p className="mt-1 text-xs text-muted">{item.label}</p>
                <p className="mt-0.5 text-xs text-muted/80">{item.region}</p>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-[11px] tracking-widest text-muted">JAM LOKAL</p>
                  <p className="mt-1 text-2xl font-bold text-foreground">
                    {snap ? snap.formattedClock : "--:--:--"}
                  </p>
                  <p className="mt-3 text-[11px] tracking-widest text-muted">
                    SISA WAKTU
                  </p>
                  <p className="mt-1 text-sm text-foreground">
                    {snap
                      ? `${snap.days}h ${pad2(snap.hours)}j ${pad2(snap.minutes)}m ${pad2(snap.seconds)}d`
                      : "--"}
                  </p>
                </div>

                {isActive && (
                  <span className="mt-4 inline-block text-[11px] tracking-widest text-neon-4">
                    ● ACUAN AKTIF
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
