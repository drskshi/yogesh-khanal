"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 450, mass: 0.35 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const transform = useMotionTemplate`translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");

    const syncEnabled = () => {
      const fine = media.matches;
      setEnabled(fine);
      document.body.classList.toggle("custom-cursor-active", fine);
    };

    syncEnabled();
    media.addEventListener("change", syncEnabled);

    return () => {
      media.removeEventListener("change", syncEnabled);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        "a, button, [data-cursor-hover], [role='button']"
      );
      setHovering(Boolean(interactive));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
      style={{ transform, willChange: "transform" }}
    >
      <motion.div
        className="relative flex items-center justify-center"
        animate={{
          scale: hovering ? 1.7 : 1,
          opacity: hovering ? 1 : 0.92,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
      >
        <span
          className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/80 bg-theme-cursor shadow-gold-sm backdrop-blur-sm"
          style={{
            boxShadow: hovering
              ? "0 0 24px rgba(212, 175, 55, 0.35)"
              : "0 0 12px rgba(212, 175, 55, 0.18)",
            backgroundColor: hovering
              ? "rgba(212, 175, 55, 0.28)"
              : "var(--cursor-bg)",
          }}
        >
          <span className="select-none text-[9px] font-bold tracking-[0.12em] text-gold-soft">
            YK
          </span>
        </span>
      </motion.div>
    </motion.div>
  );
}
