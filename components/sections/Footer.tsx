import { Linkedin } from "lucide-react";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line pb-28 lg:pb-12">
      <div className="content-shell py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="grid h-11 w-11 place-items-center rounded-full border border-line font-display text-sm text-accent">
              {profile.monogram}
            </p>
            <p className="mt-4 font-display text-2xl text-ink">{profile.name}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
              {profile.headline}
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:items-end">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-4 gap-y-2 sm:justify-end">
                {navigation.map((item) => (
                  <li key={item.id}>
                    <a href={item.href} className="text-sm text-slate hover:text-ink">
                      {item.shortLabel}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-ink"
            >
              <Linkedin size={16} aria-hidden />
              LinkedIn
            </a>
            <a href="#home" className="text-sm font-medium text-accent">
              Back to top
            </a>
          </div>
        </div>
        <p className="mt-10 text-xs text-muted">© {year} {profile.name}. United Kingdom.</p>
      </div>
    </footer>
  );
}
