"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, MapPin, ExternalLink } from "lucide-react";
import {
  fadeUp,
  staggerContainer,
  viewportOnce,
  LINKEDIN_URL,
} from "@/lib/motion";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="container-wide section-padding relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.p
            variants={fadeUp}
            className="mb-3 flex items-center justify-center gap-2 text-sm font-medium tracking-wide text-gold"
          >
            <Mail size={15} className="transition-transform hover:scale-110" />
            {"// Contact"}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl md:text-5xl"
          >
            Let&apos;s connect
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-base text-fg-muted sm:text-lg"
          >
            Open to conversations around business development, hospitality
            leadership, and client relationship roles.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mt-12 max-w-lg"
        >
          <motion.div
            variants={fadeUp}
            data-cursor-hover
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <ul className="space-y-5">
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="group flex items-start gap-4 rounded-xl p-2 transition-colors hover:bg-surface-hover"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <Linkedin size={18} />
                  </span>
                  <span className="text-left">
                    <span className="block text-sm font-medium text-fg-muted">
                      LinkedIn
                    </span>
                    <span className="mt-0.5 flex items-center gap-1.5 text-base text-fg transition-colors group-hover:text-gold">
                      linkedin.com/in/yogeshkhanal-447190357
                      <ExternalLink size={13} className="opacity-60" />
                    </span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-4 p-2">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold">
                  <MapPin size={18} />
                </span>
                <span className="text-left">
                  <span className="block text-sm font-medium text-fg-muted">
                    Location
                  </span>
                  <span className="mt-0.5 block text-base text-fg">
                    United Kingdom
                  </span>
                </span>
              </li>
            </ul>

            <motion.a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-charcoal shadow-gold transition-colors hover:bg-gold-soft"
            >
              <Linkedin size={16} />
              Connect on LinkedIn
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
