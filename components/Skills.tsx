"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Sparkles,
  TrendingUp,
  MessageCircle,
  Users,
  Handshake,
  Target,
  BarChart3,
  FileText,
  Award,
  UserCheck,
  HeartHandshake,
  CalendarDays,
  ShieldCheck,
  Package,
} from "lucide-react";
import {
  fadeUp,
  staggerContainer,
  staggerFast,
  viewportOnce,
} from "@/lib/motion";

type Skill = { name: string; icon: LucideIcon };

const topSkills: Skill[] = [
  { name: "Business Development Support", icon: TrendingUp },
  { name: "Communication", icon: MessageCircle },
  { name: "Team Leadership", icon: Users },
];

const coreCompetencies: Skill[] = [
  { name: "Building & Managing Relationships", icon: Handshake },
  { name: "Strategy & Planning", icon: Target },
  { name: "Market & Competitive Analysis", icon: BarChart3 },
  { name: "Proposal & Deal Management", icon: FileText },
  { name: "Brand & Business Representation", icon: Award },
];

const hospitalitySkills: Skill[] = [
  { name: "Team Leadership & Staff Training", icon: UserCheck },
  { name: "Guest Relations & Client Satisfaction", icon: HeartHandshake },
  { name: "Event Coordination & On-Site Management", icon: CalendarDays },
  { name: "Health & Safety / Hygiene Compliance", icon: ShieldCheck },
  { name: "Inventory & Vendor Coordination", icon: Package },
];

function SkillGroup({
  title,
  skills,
}: {
  title: string;
  skills: Skill[];
}) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <motion.h3
        variants={fadeUp}
        className="mb-5 font-display text-lg font-semibold text-fg sm:text-xl"
      >
        {title}
      </motion.h3>
      <motion.div
        variants={staggerFast}
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skills.map(({ name, icon: Icon }) => (
          <motion.div
            key={name}
            variants={fadeUp}
            data-cursor-hover
            whileHover={{ y: -3, scale: 1.02 }}
            className="glass group flex items-center gap-3 rounded-xl px-4 py-3.5 transition-shadow hover:shadow-gold-sm"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-gold/10 text-gold transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
              <Icon size={16} />
            </span>
            <span className="text-sm font-medium text-fg-secondary">{name}</span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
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
          className="mb-14 max-w-3xl"
        >
          <motion.p
            variants={fadeUp}
            className="mb-3 flex items-center gap-2 text-sm font-medium tracking-wide text-gold"
          >
            <Sparkles
              size={15}
              className="transition-transform hover:rotate-12"
            />
            {"// Skills"}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl md:text-5xl"
          >
            What I bring to the table
          </motion.h2>
        </motion.div>

        <div className="space-y-12">
          <SkillGroup title="Top Skills" skills={topSkills} />
          <SkillGroup title="Core Competencies" skills={coreCompetencies} />
          <SkillGroup
            title="Hospitality & Operations"
            skills={hospitalitySkills}
          />
        </div>
      </div>
    </section>
  );
}
