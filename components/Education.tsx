"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";
import {
  fadeUp,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";

export default function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
      />
      <div className="container-wide section-padding">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-12 max-w-3xl"
        >
          <motion.p
            variants={fadeUp}
            className="mb-3 flex items-center gap-2 text-sm font-medium tracking-wide text-gold"
          >
            <GraduationCap
              size={15}
              className="transition-transform hover:scale-110"
            />
            {"// Education"}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl md:text-5xl"
          >
            Academic background
          </motion.h2>
        </motion.div>

        <motion.article
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          data-cursor-hover
          whileHover={{ y: -4, scale: 1.01 }}
          className="glass mx-auto max-w-3xl rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-gold/30 bg-gold/10 text-gold">
              <GraduationCap size={26} />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-fg sm:text-2xl">
                University of Bedfordshire
              </h3>
              <p className="mt-1 text-base font-medium text-gold-soft">
                Bachelor&apos;s Degree, Computer Science
              </p>
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-fg-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={13} className="text-gold/70" />
                  January 2021 – January 2024
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-fg-muted sm:text-base">
                A technical foundation that supports analytical thinking,
                structured problem-solving, and data-informed decision-making in
                business strategy and operations.
              </p>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
