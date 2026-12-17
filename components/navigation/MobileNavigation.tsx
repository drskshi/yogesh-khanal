"use client";

import { Ellipsis } from "lucide-react";
import { useState } from "react";
import { MobileMoreMenu } from "@/components/navigation/MobileMoreMenu";
import { mobileMore, mobilePrimary } from "@/data/navigation";
import { useNavigation } from "@/components/providers/NavigationProvider";
import { cn } from "@/lib/utils";

export function MobileNavigation() {
  const { active, setActive } = useNavigation();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreActive = mobileMore.some((item) => item.id === active);

  return (
    <>
      <nav
        aria-label="Primary"
        className="fixed inset-x-4 z-50 lg:hidden"
        style={{ bottom: "calc(12px + env(safe-area-inset-bottom))" }}
      >
        <ul className="grid h-[72px] grid-cols-5 rounded-[24px] border border-line bg-paper px-1 shadow-nav">
          {mobilePrimary.map((item) => {
            const Icon = item.icon;
            const current = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={current ? "location" : undefined}
                  aria-label={item.label}
                  onClick={() => setActive(item.id)}
                  className={cn(
                    "flex h-full flex-col items-center justify-center gap-1 rounded-2xl text-[10px] font-medium",
                    current ? "text-accent" : "text-muted"
                  )}
                >
                  <span
                    className={cn(
                      "grid h-8 w-10 place-items-center rounded-full",
                      current && "bg-accent-bg"
                    )}
                  >
                    <Icon size={18} strokeWidth={1.75} />
                  </span>
                  {item.shortLabel}
                </a>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-expanded={moreOpen}
              aria-label="More sections"
              onClick={() => setMoreOpen(true)}
              className={cn(
                "flex h-full w-full flex-col items-center justify-center gap-1 rounded-2xl text-[10px] font-medium",
                moreActive || moreOpen ? "text-accent" : "text-muted"
              )}
            >
              <span
                className={cn(
                  "grid h-8 w-10 place-items-center rounded-full",
                  (moreActive || moreOpen) && "bg-accent-bg"
                )}
              >
                <Ellipsis size={18} strokeWidth={1.75} />
              </span>
              More
            </button>
          </li>
        </ul>
      </nav>
      <MobileMoreMenu open={moreOpen} onClose={() => setMoreOpen(false)} />
    </>
  );
}
