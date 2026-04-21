"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Layers,
  Sparkles,
  Trophy,
  UsersRound,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { EASE_OUT, DURATION, VIEWPORT_ONCE } from "@/lib/motion-presets";
import { cn } from "@/lib/utils";

const items = [
  { icon: Sparkles, title: "22+ Years Experience" },
  { icon: UsersRound, title: "Personalized Attention" },
  { icon: Layers, title: "Small Batches" },
  { icon: Trophy, title: "Placement Aptitude Training" },
  { icon: GraduationCap, title: "Olympiad & Scholarship Coaching" },
] as const;

export function HighlightsStripSection() {
  return (
    <section className="relative border-y border-navy-950/10 bg-gradient-to-r from-navy-50/90 via-white to-navy-50/90 py-10 sm:py-12">
      <Container>
        <h2 className="sr-only">Academy highlights</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item, idx) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: DURATION.section, delay: idx * 0.05, ease: EASE_OUT }}
              className={cn(
                "flex items-center gap-3 rounded-2xl bg-white/90 p-4 ring-1 ring-navy-950/10 shadow-[var(--shadow-soft)] backdrop-blur-sm",
                "transition duration-300 hover:-translate-y-0.5 hover:ring-royal-500/20",
              )}
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-navy-950 to-royal-600 text-white ring-1 ring-white/15">
                <item.icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="text-sm font-semibold leading-snug text-navy-950">{item.title}</span>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
