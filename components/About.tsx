"use client";

import { motion } from "framer-motion";
import { User, Briefcase, GraduationCap, Building2 } from "lucide-react";
import {
  fadeUp,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";

const stats = [
  {
    icon: Briefcase,
    value: "5+",
    label: "Years",
    detail: "Hospitality & Client-Facing Leadership",
  },
  {
    icon: Building2,
    value: "6",
    label: "Roles",
    detail: "Across leading hotel & hospitality brands",
  },
  {
    icon: GraduationCap,
    value: "BSc",
    label: "Computer Science",
    detail: "University of Bedfordshire",
  },
  {
    icon: User,
    value: "Present",
    label: "Current Role",
    detail: "Business Development Manager, ASL Management Services",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container-wide section-padding">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-3xl"
        >
          <motion.p
            variants={fadeUp}
            className="mb-3 flex items-center gap-2 text-sm font-medium tracking-wide text-gold"
          >
            <User size={15} className="transition-transform hover:scale-110" />
            {"// About"}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl md:text-5xl"
          >
            Leadership across hospitality and business
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-base leading-relaxed text-fg-muted sm:text-lg"
          >
            I&apos;m a versatile professional who has grown from front-of-house
            leadership in five-star hotels and private members&apos; clubs into
            business development — building and managing client relationships,
            shaping strategy, and representing brands with confidence. My
            academic foundation in Computer Science (University of Bedfordshire)
            gives me an analytical edge that I bring into market analysis,
            planning, and deal management, while years of hands-on team
            leadership in fast-paced hospitality environments shaped my
            communication and people-management skills.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {stats.map(({ icon: Icon, value, label, detail }) => (
            <motion.div
              key={label}
              variants={fadeUp}
              data-cursor-hover
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass group rounded-2xl p-6 transition-shadow hover:shadow-gold-sm"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Icon size={18} />
              </div>
              <p className="font-display text-3xl font-bold text-fg">
                {value}
              </p>
              <p className="mt-1 text-sm font-medium text-gold">{label}</p>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                {detail}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
