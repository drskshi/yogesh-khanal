import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/data/education";
import { formatRange } from "@/lib/duration";

export function EducationTimeline() {
  return (
    <section id="education" className="section bg-paper">
      <div className="content-shell">
        <SectionHeading
          eyebrow="Education"
          title="Academic background."
          description="The qualification on record. No separate professional certifications are listed in the existing profile."
        />
        <ol className="relative mt-12 max-w-3xl space-y-8 border-l border-line pl-8">
          {education.map((item) => (
            <li key={item.id} className="relative">
              <span
                className="absolute -left-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-paper"
                aria-hidden
              />
              <p className="text-sm text-muted">{formatRange(item.start, item.end)}</p>
              <h3 className="mt-2 font-display text-2xl text-ink">{item.institution}</h3>
              <p className="mt-1 text-base font-medium text-ink">
                {item.qualification}, {item.subject}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate sm:text-base">
                {item.focus}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
