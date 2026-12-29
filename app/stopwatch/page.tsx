import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stopwatch",
};

export default function StopwatchPage() {
  return (
    <section
      aria-label="Stopwatch"
      className="relative flex min-h-[calc(100svh-5rem)] flex-col items-center justify-center px-4 pb-16 pt-20 text-center sm:px-6"
    >
      <h1 className="text-3d-neon tone-1 relative z-10 text-4xl font-bold tracking-[0.2em] sm:text-6xl">
        STOPWATCH
      </h1>
      <p className="relative z-10 mt-4 text-xs tracking-[0.3em] text-muted sm:text-sm">
        HALAMAN STOPWATCH
      </p>
    </section>
  );
}
