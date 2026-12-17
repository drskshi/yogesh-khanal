"use client";

import { ArrowDown, Linkedin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { FramedPhoto } from "@/components/ui/FramedPhoto";
import { profile } from "@/data/profile";
import { easeOut } from "@/lib/motion";

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section id="home" className="section pb-20 pt-10 sm:pt-16 lg:flex lg:min-h-[100svh] lg:items-center lg:py-16">
      <div className="content-shell grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.9fr)] lg:gap-16">
        <div>
          <motion.p
            className="eyebrow"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: easeOut }}
          >
            {profile.eyebrow}
          </motion.p>
          <motion.h1
            className="display mt-4 text-ink"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: easeOut }}
          >
            Yogesh Khanal.
          </motion.h1>
          <motion.p
            className="mt-5 max-w-xl font-display text-xl leading-snug text-ink sm:text-2xl"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            {profile.headline}
          </motion.p>
          <motion.p
            className="mt-5 max-w-xl text-base leading-relaxed text-slate sm:text-lg"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.16 }}
          >
            {profile.introduction}
          </motion.p>
          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Button href="#career">
              Explore My Journey
              <ArrowDown size={16} aria-hidden />
            </Button>
            <Button href={profile.linkedin} variant="secondary" external>
              <Linkedin size={16} aria-hidden />
              Connect on LinkedIn
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: easeOut }}
        >
          <FramedPhoto
            src="/images/portrait-evening.jpg"
            alt="Yogesh Khanal standing at night in front of a field of illuminated white flowers, facing the camera."
            width={768}
            height={1024}
            priority
            sizes="(min-width: 1024px) 480px, 100vw"
            caption={`${profile.currentRole} · ${profile.currentCompany}`}
          />
        </motion.div>
      </div>
    </section>
  );
}
