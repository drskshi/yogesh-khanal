"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const options = [
  { id: "light", label: "Light mode", icon: Sun },
  { id: "dark", label: "Dark mode", icon: Moon },
  { id: "system", label: "System theme", icon: Monitor },
] as const;

export function ThemeSwitcher({
  expanded,
  onTooltip,
  onTooltipEnd,
}: {
  expanded: boolean;
  onTooltip?: (label: string, element: HTMLElement) => void;
  onTooltipEnd?: () => void;
}) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const selected = mounted ? theme ?? "system" : "system";
  const current = options.find((option) => option.id === selected) ?? options[2];
  const CurrentIcon = current.icon;

  if (!expanded) {
    return (
      <button
        type="button"
        aria-label={`${current.label}. Activate to change theme.`}
        className="grid h-11 w-11 place-items-center rounded-xl text-slate hover:bg-mist hover:text-ink"
        onClick={() => {
          const order = ["light", "dark", "system"] as const;
          const index = order.indexOf(selected as (typeof order)[number]);
          setTheme(order[(index + 1) % order.length]);
        }}
        onMouseEnter={(event) => onTooltip?.(current.label, event.currentTarget)}
        onMouseLeave={onTooltipEnd}
        onFocus={(event) => onTooltip?.(current.label, event.currentTarget)}
        onBlur={onTooltipEnd}
      >
        <CurrentIcon size={18} strokeWidth={1.75} />
      </button>
    );
  }

  return (
    <div className="px-1.5">
      <p className="px-1.5 pb-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
        Theme
      </p>
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-mist p-1" role="group" aria-label="Theme">
        {options.map(({ id, label, icon: Icon }) => {
          const active = selected === id;
          return (
            <button
              key={id}
              type="button"
              aria-label={label}
              aria-pressed={active}
              onClick={() => setTheme(id)}
              className={cn(
                "grid h-9 place-items-center rounded-lg text-slate",
                active ? "bg-paper text-accent shadow-card" : "hover:text-ink"
              )}
            >
              <Icon size={16} strokeWidth={1.75} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
