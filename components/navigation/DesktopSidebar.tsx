"use client";

import { Linkedin, Pin, PinOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NavigationItem } from "@/components/navigation/NavigationItem";
import { ThemeSwitcher } from "@/components/navigation/ThemeSwitcher";
import { navigation } from "@/data/navigation";
import { LINKEDIN_URL, profile } from "@/data/profile";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useNavigation } from "@/components/providers/NavigationProvider";
import { cn } from "@/lib/utils";

const PIN_KEY = "yk-nav-pinned";

type TooltipState = { label: string; top: number; left: number } | null;

export function DesktopSidebar() {
  const { active, setActive } = useNavigation();
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [touchOpen, setTouchOpen] = useState(false);
  const [tooltip, setTooltip] = useState<TooltipState>(null);
  const [ready, setReady] = useState(false);
  const leaveTimer = useRef<number | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setPinned(window.localStorage.getItem(PIN_KEY) === "true");
    setReady(true);
  }, []);

  const expanded = pinned || hovered || focusWithin || (!canHover && touchOpen);

  const clearLeave = () => {
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
  };

  const showTooltip = (label: string, element: HTMLElement) => {
    if (expanded) return;
    const rect = element.getBoundingClientRect();
    setTooltip({
      label,
      top: rect.top + rect.height / 2,
      left: rect.right + 12,
    });
  };

  const hideTooltip = () => setTooltip(null);

  useEffect(() => {
    if (expanded) setTooltip(null);
  }, [expanded]);

  const togglePin = () => {
    setPinned((current) => {
      const next = !current;
      window.localStorage.setItem(PIN_KEY, String(next));
      return next;
    });
  };

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Primary"
        onMouseEnter={() => {
          if (!canHover) return;
          clearLeave();
          setHovered(true);
        }}
        onMouseLeave={() => {
          if (!canHover) return;
          clearLeave();
          leaveTimer.current = window.setTimeout(() => setHovered(false), 200);
        }}
        onFocusCapture={() => setFocusWithin(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setFocusWithin(false);
          }
        }}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          setHovered(false);
          setFocusWithin(false);
          setTouchOpen(false);
          if (pinned) {
            setPinned(false);
            window.localStorage.setItem(PIN_KEY, "false");
          }
          (document.activeElement as HTMLElement | null)?.blur();
        }}
        className={cn(
          "fixed left-6 top-1/2 z-50 hidden max-h-[calc(100svh-2rem)] -translate-y-1/2 flex-col overflow-y-auto rounded-[22px] border border-line bg-paper py-2.5 shadow-nav transition-[width] duration-320 ease-out lg:flex",
          expanded ? "w-[232px]" : "w-[68px]"
        )}
      >
        <div className={cn("flex items-center px-3", expanded ? "gap-2.5" : "")}>
          <a
            href="#home"
            aria-label="Yogesh Khanal, home"
            onClick={() => setActive("home")}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-mist font-display text-sm text-accent"
          >
            {profile.monogram}
          </a>
          <span className={cn("min-w-0", expanded ? "block" : "sr-only")}>
            <span className="block truncate text-sm font-semibold text-ink">
              {profile.name}
            </span>
            <span className="block truncate text-[11px] text-muted">
              Business development
            </span>
          </span>
        </div>

        {ready && !canHover ? (
          <button
            type="button"
            className="mx-3 mt-2 h-8 rounded-lg text-xs font-medium text-slate hover:bg-mist"
            aria-expanded={touchOpen}
            onClick={() => setTouchOpen((open) => !open)}
          >
            <span className={expanded ? "" : "sr-only"}>
              {touchOpen ? "Collapse" : "Expand"}
            </span>
            <span aria-hidden className={expanded ? "sr-only" : ""}>
              {touchOpen ? "–" : "+"}
            </span>
          </button>
        ) : null}

        <div className="mx-3 my-2 h-px bg-line" />

        <ul className="flex flex-col gap-0.5 px-2.5">
          {navigation.map((item) => (
            <li key={item.id}>
              <NavigationItem
                item={item}
                active={active === item.id}
                expanded={expanded}
                onNavigate={() => setActive(item.id)}
                onTooltip={showTooltip}
                onTooltipEnd={hideTooltip}
              />
            </li>
          ))}
        </ul>

        <div className="mx-3 my-2 h-px bg-line" />

        <div className="flex flex-col gap-0.5 px-2.5">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-11 items-center rounded-xl text-slate hover:bg-mist hover:text-ink"
            onMouseEnter={(event) => showTooltip("LinkedIn", event.currentTarget)}
            onMouseLeave={hideTooltip}
            onFocus={(event) => showTooltip("LinkedIn", event.currentTarget)}
            onBlur={hideTooltip}
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center">
              <Linkedin size={18} strokeWidth={1.75} />
            </span>
            <span className={cn("pr-3 text-sm font-medium", expanded ? "" : "sr-only")}>
              LinkedIn
            </span>
          </a>

          <ThemeSwitcher
            expanded={expanded}
            onTooltip={showTooltip}
            onTooltipEnd={hideTooltip}
          />

          <button
            type="button"
            aria-pressed={pinned}
            aria-label={pinned ? "Unpin navigation" : "Pin navigation open"}
            onClick={togglePin}
            className="flex h-11 items-center rounded-xl text-slate hover:bg-mist hover:text-ink"
            onMouseEnter={(event) =>
              showTooltip(pinned ? "Unpin navigation" : "Pin navigation", event.currentTarget)
            }
            onMouseLeave={hideTooltip}
            onFocus={(event) =>
              showTooltip(pinned ? "Unpin navigation" : "Pin navigation", event.currentTarget)
            }
            onBlur={hideTooltip}
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center">
              {pinned ? (
                <PinOff size={18} strokeWidth={1.75} />
              ) : (
                <Pin size={18} strokeWidth={1.75} />
              )}
            </span>
            <span className={cn("pr-3 text-sm font-medium", expanded ? "" : "sr-only")}>
              {pinned ? "Unpin" : "Pin open"}
            </span>
          </button>
        </div>
      </nav>

      {tooltip && !expanded ? (
        <div
          role="tooltip"
          className="pointer-events-none fixed z-50 hidden -translate-y-1/2 whitespace-nowrap rounded-md bg-[var(--tooltip-bg)] px-2.5 py-1 text-xs font-medium text-[var(--tooltip-text)] shadow-nav lg:block"
          style={{ top: tooltip.top, left: tooltip.left }}
        >
          {tooltip.label}
        </div>
      ) : null}
    </>
  );
}
