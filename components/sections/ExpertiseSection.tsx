import { SectionHeading } from "@/components/ui/SectionHeading";
import { expertise } from "@/data/expertise";

export function ExpertiseSection() {
  return (
    <section id="expertise" className="section bg-paper">
      <div className="content-shell">
        <SectionHeading
          eyebrow="Expertise"
          title="What the work has actually involved."
          description="Drawn from roles in business development, hotels and events. No scores, and nothing listed that the record does not support."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {expertise.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.title}>
                <article className="h-full rounded-2xl border border-line bg-canvas p-6 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-lift">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-bg text-accent">
                    <Icon size={18} strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{item.description}</p>
                  <p className="mt-3 text-xs leading-relaxed text-muted">{item.context}</p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
