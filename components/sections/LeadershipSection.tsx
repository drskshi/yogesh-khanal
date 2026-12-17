import { FramedPhoto } from "@/components/ui/FramedPhoto";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { principles } from "@/data/leadership";

export function LeadershipSection() {
  return (
    <section id="leadership" className="section">
      <div className="content-shell">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Leadership"
              title="A practical way of working."
              description="These are the habits the roles have required. They are not a manifesto."
            />
            <ol className="mt-10 divide-y divide-line border-y border-line">
              {principles.map((principle, index) => (
                <li key={principle.title} className="grid gap-2 py-5 sm:grid-cols-[4.5rem_1fr] sm:gap-6">
                  <span className="font-display text-xl text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-ink">{principle.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate sm:text-base">
                      {principle.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <FramedPhoto
            src="/images/profile-evening.jpg"
            alt="Yogesh Khanal in profile at night, with illuminated white flowers behind him."
            width={768}
            height={1024}
            sizes="(min-width: 1024px) 420px, 100vw"
            caption="Evening, among illuminated flowers."
          />
        </div>
      </div>
    </section>
  );
}
