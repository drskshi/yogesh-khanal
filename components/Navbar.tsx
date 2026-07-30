"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import {
  Menu,
  X,
  User,
  Sparkles,
  Briefcase,
  GraduationCap,
  Mail,
  Linkedin,
} from "lucide-react";
import { LINKEDIN_URL } from "@/lib/motion";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "#about", label: "About", icon: User },
  { href: "#skills", label: "Skills", icon: Sparkles },
  { href: "#experience", label: "Experience", icon: Briefcase },
  { href: "#education", label: "Education", icon: GraduationCap },
  { href: "#contact", label: "Contact", icon: Mail },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-theme bg-theme-nav shadow-gold-sm backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="container-wide section-padding flex h-16 items-center justify-between md:h-20">
        <a
          href="#home"
          className="group flex items-center gap-3"
          data-cursor-hover
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-display text-sm font-bold text-gold transition-transform duration-300 group-hover:scale-105">
            YK
          </span>
          <span className="font-display text-sm font-semibold tracking-wide text-fg sm:text-base">
            Yogesh Khanal
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <a
                href={href}
                data-cursor-hover
                className="group flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-fg-muted transition-colors hover:text-gold"
              >
                <Icon
                  size={14}
                  className="text-gold/70 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                />
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />

          <motion.a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-sm font-medium text-gold transition-colors hover:bg-gold/20 sm:inline-flex"
          >
            <Linkedin size={15} />
            Let&apos;s Connect
          </motion.a>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            data-cursor-hover
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-theme text-fg lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-theme bg-surface/95 backdrop-blur-xl lg:hidden"
        >
          <ul className="section-padding flex flex-col gap-1 py-4">
            {links.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-fg-secondary hover:bg-surface-hover hover:text-gold"
                >
                  <Icon size={16} className="text-gold" />
                  {label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-3 text-sm font-medium text-gold"
              >
                <Linkedin size={15} />
                Let&apos;s Connect
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
