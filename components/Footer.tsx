"use client";

import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { LINKEDIN_URL, fadeUp, viewportOnce } from "@/lib/motion";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-theme">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent"
      />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="container-wide section-padding py-12"
      >
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-lg font-semibold text-fg">
              Yogesh Khanal
            </p>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">
              Hospitality & business development professional — building
              relationships, leading teams, delivering results.
            </p>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              aria-label="LinkedIn profile"
              className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold transition-transform hover:scale-110"
            >
              <Linkedin size={16} />
            </a>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-cursor-hover
                    className="text-sm text-fg-muted transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-theme pt-6 text-xs text-fg-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Yogesh Khanal</p>
          <p>Built with Next.js & Framer Motion</p>
        </div>
      </motion.div>
    </footer>
  );
}
