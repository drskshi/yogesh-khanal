"use client";

import type { NavItem } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function NavigationItem({
  item,
  active,
  expanded,
  onNavigate,
  onTooltip,
  onTooltipEnd,
}: {
  item: NavItem;
  active: boolean;
  expanded: boolean;
  onNavigate?: () => void;
  onTooltip?: (label: string, element: HTMLElement) => void;
  onTooltipEnd?: () => void;
}) {
  const Icon = item.icon;

  return (
    <a
      href={item.href}
      aria-current={active ? "location" : undefined}
      aria-label={item.label}
      onClick={onNavigate}
      onMouseEnter={(event) => onTooltip?.(item.label, event.currentTarget)}
      onMouseLeave={onTooltipEnd}
      onFocus={(event) => onTooltip?.(item.label, event.currentTarget)}
      onBlur={onTooltipEnd}
      className={cn(
        "group flex h-11 items-center rounded-xl text-sm text-slate",
        active ? "bg-accent-bg text-ink" : "hover:bg-mist hover:text-ink",
        item.prominent && !active && "text-ink"
      )}
    >
      <span className="relative grid h-11 w-11 shrink-0 place-items-center">
        {active ? (
          <span className="absolute left-1.5 h-4 w-0.5 rounded-full bg-accent" aria-hidden />
        ) : null}
        <Icon
          size={18}
          strokeWidth={1.75}
          className={cn(item.prominent && "text-accent", active && "text-accent")}
        />
      </span>
      <span
        className={cn(
          "truncate pr-3 font-medium transition-opacity duration-200",
          expanded ? "opacity-100" : "sr-only"
        )}
      >
        {item.label}
      </span>
    </a>
  );
}
