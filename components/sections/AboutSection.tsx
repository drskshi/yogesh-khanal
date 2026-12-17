import { FramedPhoto } from "@/components/ui/FramedPhoto";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

const highlights = [
  { label: "Current role", value: `${profile.currentRole}, ${profile.currentCompany}` },
  { label: "Based", value: profile.location },
  { label: "Workplace", value: profile.currentPlace },
  { label: "Education", value: "BSc Computer Science, University of Bedfordshire" },
];

export function AboutSection() {
  return (
    <section id="about" className="section bg-paper">
      <div className="content-shell">
        <SectionHeading
          eyebrow="About me"
          title="From hotel operations into business development."
        />
        <div className="mt-12 grid items-start gap-12 lg:mt-16 lg:grid-cols-[minmax(260px,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
          <FramedPhoto
            src="/images/portrait-memorial.jpg"
            alt="Yogesh Khanal standing in front of the Commando Memorial, facing the camera."
            width={768}
            height={1024}
            sizes="(min-width: 1024px) 420px, 100vw"
            caption="Commando Memorial."
          />
          <div className="space-y-5 text-base leading-relaxed text-slate sm:text-lg">
            <p>
              I work in business development and hospitality in the United Kingdom.
              The through-line is relationships: with clients, with guests, and with
              the teams who deliver the service.
            </p>
            <p>
              The path started in banqueting at The Landmark London, then guest
              service at Hilton Garden Inn and food and beverage supervision at
              Sheraton Hotels & Resorts. I went on to lead meetings and events at
              InterContinental Hotels & Resorts and worked front of house at Victory
              Services Club, before moving into business development with ASL
              Management Services in Hounslow.
            </p>
            <p>
              A BSc in Computer Science from the University of Bedfordshire ran
              alongside that work. I use it for structured thinking in planning and
              market analysis. It does not replace time spent on the floor.
            </p>
            <p>
              I am interested in commercial work that still depends on trust, and in
              hospitality where the brief, the operation and the guest are looked
              after with the same care. I am open to conversations about business
              development, hospitality leadership and client relationships.
            </p>
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item.label} className="bg-canvas px-4 py-4">
                  <dt className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
