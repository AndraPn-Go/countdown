import SectionHeading from "@/components/SectionHeading";

const FEATURES = [
  {
    code: "A1",
    title: "Akurat per zona",
    body: "Target 00:00:00 dihitung dari offset UTC+7, UTC+8, dan UTC+9 — bukan dari jam lokal perangkatmu.",
  },
  {
    code: "B2",
    title: "Real-time",
    body: "Angka diperbarui setiap 250 ms di sisi client, sehingga detik tidak pernah terlihat melompat.",
  },
  {
    code: "C3",
    title: "Tanpa backend",
    body: "Dibangun dengan Next.js App Router dan TypeScript. Seluruh perhitungan berjalan langsung di browser.",
  },
] as const;

export default function AboutSection() {
  return (
    <section id="tentang" className="px-4 py-20 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="03 // TENTANG"
          title="Countdown kecil dari proyek gabut"
          description="Hitung mundur menuju tahun baru khusus untuk waktu Indonesia, dibungkus tema 3D neon."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {FEATURES.map((feature) => (
            <article key={feature.code} className="card-3d-neon tone-1 p-6">
              <span className="text-xs tracking-widest text-neon-4">
                [{feature.code}]
              </span>
              <h3 className="mt-3 text-lg font-bold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {feature.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
