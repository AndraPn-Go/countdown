"use client";

import { useCountdown } from "@/components/countdown-context";
import SectionHeading from "@/components/SectionHeading";

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export default function YearProgressSection() {
  const { snapshot, zone } = useCountdown();

  const year = snapshot?.currentYear ?? 2026;
  const totalDays = isLeapYear(year) ? 366 : 365;
  const progress = snapshot?.yearProgressPercent ?? 0;
  const dayOfYear = Math.min(
    totalDays,
    Math.floor((progress / 100) * totalDays) + 1
  );

  const stats = snapshot
    ? [
        { label: "HARI KE-", value: `${dayOfYear}/${totalDays}` },
        { label: "SISA HARI", value: String(snapshot.days) },
        { label: "SISA MINGGU", value: String(Math.floor(snapshot.days / 7)) },
        {
          label: "SISA JAM",
          value: (snapshot.days * 24 + snapshot.hours).toLocaleString("id-ID"),
        },
      ]
    : [
        { label: "HARI KE-", value: "--" },
        { label: "SISA HARI", value: "--" },
        { label: "SISA MINGGU", value: "--" },
        { label: "SISA JAM", value: "--" },
      ];

  return (
    <section id="progres" className="px-4 py-20 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="01 // PROGRES"
          title={`Tahun ${year} sudah berjalan`}
          description={`Persentase dihitung real-time berdasarkan zona ${zone}, dari 01 Jan ${year} 00:00 hingga 01 Jan ${year + 1} 00:00.`}
        />

        <div className="card-3d-neon tone-1 p-6 sm:p-8">
          <div className="flex items-end justify-between gap-4">
            <span className="text-xs tracking-widest text-neon-1">
              {year} → {year + 1}
            </span>
            <span className="text-3d-neon text-3xl font-bold sm:text-4xl">
              {snapshot ? `${progress.toFixed(4)}%` : "--.----%"}
            </span>
          </div>

          <div className="progress-3d-track mt-5 h-4 w-full overflow-hidden rounded-full p-0.5">
            <div
              className="progress-3d-fill h-full rounded-full transition-[width] duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-white/10 bg-black/25 p-4"
              >
                <dt className="text-[11px] tracking-widest text-muted">
                  {stat.label}
                </dt>
                <dd className="mt-1 text-xl font-bold text-foreground">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
