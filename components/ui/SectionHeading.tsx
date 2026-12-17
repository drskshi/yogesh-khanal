export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-3 text-ink text-balance">{title}</h2>
      {description ? (
        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
          {description}
        </p>
      ) : null}
    </header>
  );
}
