"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { trustStripItems } from "@/lib/testimonials-page-content";
import { EASE_OUT, DURATION, VIEWPORT_ONCE } from "@/lib/motion-presets";

export function TestimonialsTrustStrip() {
  return (
    <section className="border-y border-navy-950/10 bg-navy-950 py-10 text-white">
      <Container>
        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: DURATION.section, ease: EASE_OUT }}
        >
          {trustStripItems.map((item) => (
            <div key={item.label} className="text-center lg:text-left">
              <p className="font-display text-2xl tracking-tight text-white sm:text-3xl">{item.value}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/55">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
