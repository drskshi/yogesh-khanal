"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Building2,
  MapPin,
  Calendar,
} from "lucide-react";
import {
  fadeUp,
  slideFromLeft,
  slideFromRight,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";

type ExperienceItem = {
  company: string;
  role: string;
  dates: string;
  location?: string;
  description?: string;
  tags?: string[];
};

const experiences: ExperienceItem[] = [
  {
    company: "ASL Management Services Company",
    role: "Business Development Manager",
    dates: "November 2025 – Present (9 months)",
    location: "Hounslow",
    tags: [
      "Building & Managing Relationships",
      "Strategy & Planning",
      "Market & Competitive Analysis",
      "Proposal & Deal Management",
      "Brand & Business Representation",
    ],
  },
  {
    company: "Victory Services Club",
    role: "Front of House",
    dates: "April 2024 – September 2025 (1 year 6 months)",
    location: "Greater London, England, United Kingdom",
  },
  {
    company: "InterContinental Hotels & Resorts",
    role: "Team Leader, Meetings and Events",
    dates: "February 2024 – March 2025 (1 year 2 months)",
    description:
      "Oversaw the coordination and execution of events to ensure they ran smoothly. Led the event team, assigned responsibilities, and ensured all preparations met client expectations. Communicated with clients, vendors, and internal departments to manage logistics such as setup, catering, and equipment. Monitored event timelines, handled on-site issues promptly, and maintained high service standards throughout — while briefing staff, upholding safety protocols, and ensuring guest satisfaction.",
  },
  {
    company: "Sheraton Hotels & Resorts",
    role: "Supervisor",
    dates: "February 2023 – January 2024 (1 year)",
    location: "Bath Road,Harlington,hayes, UB3 5BP, United Kingdom",
    description:
      "Oversaw daily operations in the Food & Beverage department to ensure smooth service, managed staff schedules, and maintained high standards of food quality and hygiene. Trained and motivated the team, handled guest complaints promptly, and ensured excellent customer service. Coordinated with the kitchen and other departments for timely service, monitored inventory and supplies, enforced safety regulations, and assisted in planning events while maintaining sales and expense records.",
  },
  {
    company: "Hilton Garden Inn",
    role: "Customer Service Team Lead",
    dates: "April 2022 – January 2023 (10 months)",
    location: "Hatton, England, United Kingdom",
    description:
      "Guided and supervised the service staff to ensure efficient, high-quality guest service. Coordinated daily operations, assigned tasks, and monitored team performance against service standards. Trained new employees, resolved guest issues, and maintained smooth communication between kitchen and service staff, while ensuring compliance with hygiene and safety regulations and assisting with inventory control.",
  },
  {
    company: "The Landmark London",
    role: "Head Banquet Waiter",
    dates: "February 2021 – March 2022 (1 year 2 months)",
    description:
      "Oversaw the service team during events, ensuring smooth and efficient food and beverage service. Coordinated staff duties, managed table setups, and ensured all guest needs were met promptly and professionally. Communicated with the kitchen and event planners to deliver timely, high-quality service, handled guest requests and complaints, and helped train new staff — contributing to seamless events and the hotel's reputation.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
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
            <Briefcase
              size={15}
              className="transition-transform hover:scale-110"
            />
            {"// Experience"}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl md:text-5xl"
          >
            Where I&apos;ve led and delivered
          </motion.h2>
        </motion.div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-gold/50 via-gold/20 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <ul className="space-y-10 md:space-y-14">
            {experiences.map((item, index) => {
              const fromLeft = index % 2 === 0;
              return (
                <motion.li
                  key={`${item.company}-${item.role}`}
                  variants={fromLeft ? slideFromLeft : slideFromRight}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  className="relative md:grid md:grid-cols-2 md:gap-10"
                >
                  <div
                    aria-hidden
                    className="absolute left-4 top-6 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-gold bg-surface shadow-gold-sm md:left-1/2"
                  />

                  <div
                    className={`pl-10 md:pl-0 ${
                      fromLeft
                        ? "md:col-start-1 md:pr-10 md:text-right"
                        : "md:col-start-2 md:pl-10"
                    }`}
                  >
                    <article
                      data-cursor-hover
                      className="glass group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-gold-sm sm:p-6"
                    >
                      <div
                        className={`mb-3 flex items-center gap-2 text-gold ${
                          fromLeft ? "md:justify-end" : ""
                        }`}
                      >
                        <Building2
                          size={16}
                          className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                        />
                        <h3 className="font-display text-lg font-semibold text-fg">
                          {item.company}
                        </h3>
                      </div>

                      <p className="text-base font-medium text-gold-soft">
                        {item.role}
                      </p>

                      <div
                        className={`mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-fg-muted ${
                          fromLeft ? "md:justify-end" : ""
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar size={13} className="text-gold/70" />
                          {item.dates}
                        </span>
                        {item.location && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin size={13} className="text-gold/70" />
                            {item.location}
                          </span>
                        )}
                      </div>

                      {item.description && (
                        <p className="mt-4 text-sm leading-relaxed text-fg-muted">
                          {item.description}
                        </p>
                      )}

                      {item.tags && (
                        <div
                          className={`mt-4 flex flex-wrap gap-2 ${
                            fromLeft ? "md:justify-end" : ""
                          }`}
                        >
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-xs font-medium text-gold-soft"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
