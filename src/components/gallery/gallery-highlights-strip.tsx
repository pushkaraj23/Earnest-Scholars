"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { galleryHighlights } from "@/lib/gallery-content";
import { EASE_OUT, DURATION, VIEWPORT_ONCE } from "@/lib/motion-presets";

export function GalleryHighlightsStrip() {
  return (
    <section className="border-y border-navy-950/10 bg-navy-50/80 py-10">
      <Container>
        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: DURATION.section, ease: EASE_OUT }}
        >
          {galleryHighlights.map((h) => (
            <div key={h.label} className="text-center lg:text-left">
              <p className="font-display text-2xl tracking-tight text-navy-950 sm:text-3xl">{h.value}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{h.label}</p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
