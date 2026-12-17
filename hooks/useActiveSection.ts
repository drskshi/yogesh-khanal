"use client";

import { useEffect, useState } from "react";

const LEGACY_HASHES: Record<string, string> = {
  experience: "career",
  skills: "expertise",
};

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "home");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const mapped = LEGACY_HASHES[hash] ?? hash;
    if (mapped && ids.includes(mapped)) {
      setActive(mapped);
      if (LEGACY_HASHES[hash]) {
        document.getElementById(mapped)?.scrollIntoView();
      }
    }

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (entry.isIntersecting) ratios.set(id, entry.intersectionRatio);
          else ratios.delete(id);
        });

        if (ratios.size === 0) return;

        const next = Array.from(ratios.entries()).sort((a, b) => {
          if (b[1] !== a[1]) return b[1] - a[1];
          return ids.indexOf(a[0]) - ids.indexOf(b[0]);
        })[0]?.[0];

        if (next) setActive(next);
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.15, 0.4, 0.75],
      }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [ids]);

  return [active, setActive] as const;
}
