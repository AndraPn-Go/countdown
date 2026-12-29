interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-8 max-w-2xl space-y-3">
      <p className="text-xs tracking-[0.3em] text-neon-4">{eyebrow}</p>
      <h2 className="text-3d-neon tone-1 text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="text-sm leading-relaxed text-muted">{description}</p>
      )}
    </div>
  );
}
