"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences, type Experience } from "@/data/experience";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import {
  currentYearMonth,
  formatMonthSpan,
  formatRange,
  inclusiveMonths,
} from "@/lib/duration";

function Duration({ item }: { item: Experience }) {
  const fixed = item.end
    ? formatMonthSpan(inclusiveMonths(item.start, item.end))
    : null;
  const [live, setLive] = useState<string | null>(fixed);

  useEffect(() => {
    if (item.end) return;
    setLive(formatMonthSpan(inclusiveMonths(item.start, currentYearMonth())));
  }, [item.end, item.start]);

  return <span>{live ?? "Current"}</span>;
}

function Responsibilities({
  lines,
  initiallyOpen,
}: {
  lines: string[];
  initiallyOpen: boolean;
}) {
  const [open, setOpen] = useState(initiallyOpen);

  return (
    <details
      className="group mt-5 max-w-2xl"
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium text-accent">
        Responsibilities
        <ChevronDown
          size={15}
          className={`transition ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </summary>
      <ul className="mt-3 space-y-2 border-l border-line pl-4 text-sm leading-relaxed text-slate">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </details>
  );
}

function TimelineEntry({ item, active }: { item: Experience; active: boolean }) {
  return (
    <article
      id={`role-${item.id}`}
      className={
        item.current
          ? "rounded-2xl border border-accent/30 bg-paper p-6 shadow-current sm:p-8"
          : "py-1"
      }
    >
      <div className="flex flex-wrap items-center gap-2">
        {item.current ? (
          <span className="rounded-full bg-accent-bg px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            Current position
          </span>
        ) : null}
        <p className="text-sm text-muted lg:hidden">{formatRange(item.start, item.end)}</p>
      </div>
      <h3 className="mt-3 font-display text-2xl leading-tight text-ink sm:text-[1.7rem]">
        {item.role}
      </h3>
      <p className="mt-1 text-base font-medium text-ink">{item.company}</p>
      <p className="mt-2 flex flex-col gap-1 text-sm text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
        <Duration item={item} />
        {item.location ? (
          <span className="inline-flex items-start gap-1.5">
            <MapPin size={14} className="mt-0.5 shrink-0 text-accent" aria-hidden />
            {item.location}
          </span>
        ) : null}
      </p>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate">{item.summary}</p>

      {item.focus ? (
        <ul className="mt-5 flex flex-wrap gap-2">
          {item.focus.map((focus) => (
            <li
              key={focus}
              className="rounded-full border border-line bg-mist px-3 py-1 text-xs text-slate"
            >
              {focus}
            </li>
          ))}
        </ul>
      ) : null}

      {item.responsibilities ? (
        <Responsibilities lines={item.responsibilities} initiallyOpen={Boolean(item.current)} />
      ) : null}
      <span className="sr-only">{active ? "In view" : ""}</span>
    </article>
  );
}

export function CareerTimeline() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(ref);
  const [activeId, setActiveId] = useState(experiences[0]?.id ?? "");

  useEffect(() => {
    const nodes = experiences
      .map((item) => document.getElementById(`role-${item.id}`))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveId(visible.target.id.replace("role-", ""));
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.2, 0.5] }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="career" className="section">
      <div className="content-shell">
        <SectionHeading
          eyebrow="Career"
          title="My Professional Journey."
          description="A journey of continuous learning, professional growth and increasing responsibility across business development, hospitality and operations."
        />

        <div ref={ref} className="relative mt-14 lg:mt-20">
          <div
            aria-hidden
            className="absolute bottom-0 left-[13px] top-0 w-px bg-line lg:left-[187px]"
          />
          <motion.div
            aria-hidden
            className="absolute left-[13px] top-0 w-px origin-top bg-accent lg:left-[187px]"
            style={{ height: "100%", scaleY: reduce ? 1 : progress }}
          />

          <ol className="space-y-14 lg:space-y-20">
            {experiences.map((item, index) => {
              const year = item.start.year;
              const showYear = index === 0 || experiences[index - 1].start.year !== year;
              const active = activeId === item.id;
              return (
                <li
                  key={item.id}
                  className="relative grid grid-cols-[28px_minmax(0,1fr)] gap-x-3 lg:grid-cols-[160px_56px_minmax(0,1fr)] lg:gap-x-0"
                >
                  <div className="hidden pt-1 lg:block">
                    {showYear ? (
                      <p className="font-display text-3xl text-ink">{year}</p>
                    ) : (
                      <p className="sr-only">{year}</p>
                    )}
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {formatRange(item.start, item.end)}
                    </p>
                  </div>
                  <div className="relative flex justify-center lg:justify-center">
                    <span
                      className={
                        item.current
                          ? "relative z-[1] mt-2 h-3.5 w-3.5 rounded-full border-2 border-accent bg-accent"
                          : active
                            ? "relative z-[1] mt-2 h-3.5 w-3.5 rounded-full border-2 border-accent bg-paper"
                            : "relative z-[1] mt-2 h-3.5 w-3.5 rounded-full border-2 border-line bg-paper"
                      }
                      aria-hidden
                    />
                  </div>
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                    transition={{ duration: 0.5 }}
                  >
                    {showYear ? (
                      <p className="mb-2 font-display text-2xl text-ink lg:hidden">{year}</p>
                    ) : null}
                    <TimelineEntry item={item} active={active} />
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
