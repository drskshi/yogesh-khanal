"use client";

import { useScroll, useSpring } from "framer-motion";
import type { RefObject } from "react";

export function useScrollProgress(ref: RefObject<HTMLDivElement | null>) {
  const { scrollYProgress } = useScroll({
    target: ref as RefObject<HTMLElement>,
    offset: ["start 65%", "end 55%"],
  });

  return useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });
}
