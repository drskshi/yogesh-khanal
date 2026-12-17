"use client";

import { Linkedin } from "lucide-react";
import { useEffect, useRef } from "react";
import { ThemeSwitcher } from "@/components/navigation/ThemeSwitcher";
import { mobileMore } from "@/data/navigation";
import { LINKEDIN_URL } from "@/data/profile";
import { useNavigation } from "@/components/providers/NavigationProvider";

export function MobileMoreMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { active, setActive } = useNavigation();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const root = dialogRef.current;
    const focusable = () =>
      Array.from(
        root?.querySelectorAll<HTMLElement>("a, button, [tabindex]:not([tabindex='-1'])") ?? []
      ).filter((element) => !element.hasAttribute("disabled"));

    focusable()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !root) return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      <button
        type="button"
        aria-label="Close menu"
        className="absolute inset-0 bg-[var(--overlay)]"
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="more-menu-title"
        className="absolute inset-x-0 bottom-0 rounded-t-[24px] border border-line bg-paper px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 shadow-nav"
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line" />
        <div className="mb-3 flex items-center justify-between">
          <h2 id="more-menu-title" className="font-display text-2xl text-ink">
            More
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 rounded-full px-3 text-sm font-medium text-slate"
          >
            Close
          </button>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {mobileMore.map((item) => {
            const Icon = item.icon;
            const current = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={current ? "location" : undefined}
                  onClick={() => {
                    setActive(item.id);
                    onClose();
                  }}
                  className="flex min-h-12 items-center gap-3 py-2 text-base text-ink"
                >
                  <Icon size={18} strokeWidth={1.75} className="text-accent" />
                  {item.label}
                </a>
              </li>
            );
          })}
          <li>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center gap-3 py-2 text-base text-ink"
            >
              <Linkedin size={18} strokeWidth={1.75} className="text-accent" />
              LinkedIn
            </a>
          </li>
        </ul>
        <div className="mt-4">
          <ThemeSwitcher expanded />
        </div>
      </div>
    </div>
  );
}
