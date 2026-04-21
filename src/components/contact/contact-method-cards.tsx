"use client";

import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site-config";
import { telHref, waHref } from "@/lib/contact-links";
import { SECTION_Y } from "@/lib/design-system";
import { staggerContainer, staggerItem, VIEWPORT_ONCE_LOOSE } from "@/lib/motion-presets";
import { cn } from "@/lib/utils";

const wa = waHref(
  "Hi Earnest Scholars — I'd like to connect about maths coaching / admissions in Ravet, Pune.",
);

const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.mapsQuery)}`;

export function ContactMethodCards() {
  const reduce = useReducedMotion();
  const stagger = reduce ? 0 : 0.09;

  return (
    <section className={cn("bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Choose your channel"
          title="Reach us the way you prefer"
          subtitle="Every option below is monitored for admissions and programme questions—pick what feels fastest today."
          align="left"
          titleUnderline
          className="max-w-2xl"
        />

        <motion.div
          className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
          variants={staggerContainer(stagger)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_ONCE_LOOSE}
        >
          <motion.div variants={staggerItem}>
            <Card className="flex h-full flex-col p-6 shadow-sm ring-1 ring-navy-950/[0.06] transition hover:shadow-[var(--shadow-soft)] hover:ring-royal-500/15 sm:p-7">
              <motion.div
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-950 text-white shadow-md"
                whileHover={reduce ? undefined : { scale: 1.06 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                <Phone className="h-5 w-5" aria-hidden />
              </motion.div>
              <h3 className="mt-5 font-display text-xl tracking-tight text-navy-950">Call</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                Best for nuanced questions and same-day clarity. If we miss you, leave a short voicemail with your
                child&apos;s class.
              </p>
              <p className="mt-4 font-semibold text-navy-950">{siteConfig.phoneDisplay}</p>
              <Button href={telHref()} className="mt-5 w-full justify-center" size="md">
                Call academy
              </Button>
            </Card>
          </motion.div>

          <motion.div variants={staggerItem}>
            <Card className="flex h-full flex-col p-6 shadow-sm ring-1 ring-navy-950/[0.06] transition hover:shadow-[var(--shadow-soft)] hover:ring-emerald-500/20 sm:p-7">
              <motion.div
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-md"
                whileHover={reduce ? undefined : { scale: 1.06 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
              </motion.div>
              <h3 className="mt-5 font-display text-xl tracking-tight text-navy-950">WhatsApp</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                Fastest for photos of reports, timetable screenshots, and “is this batch right for us?” messages.
              </p>
              <Button href={wa} variant="accent" className="mt-5 w-full justify-center" size="md">
                Open WhatsApp
              </Button>
            </Card>
          </motion.div>

          <motion.div variants={staggerItem}>
            <Card className="flex h-full flex-col p-6 shadow-sm ring-1 ring-navy-950/[0.06] transition hover:shadow-[var(--shadow-soft)] hover:ring-royal-500/15 sm:p-7">
              <motion.div
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal-600 text-white shadow-md"
                whileHover={reduce ? undefined : { scale: 1.06 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                <Mail className="h-5 w-5" aria-hidden />
              </motion.div>
              <h3 className="mt-5 font-display text-xl tracking-tight text-navy-950">Email</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                Ideal for detailed enquiries and attachments. We route admissions mail to the right coordinator.
              </p>
              <p className="mt-4 break-all text-sm font-semibold text-royal-800">{siteConfig.email}</p>
              <Button
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Enquiry — Earnest Scholars")}`}
                variant="secondary"
                className="mt-5 w-full justify-center"
                size="md"
              >
                Compose email
              </Button>
            </Card>
          </motion.div>

          <motion.div variants={staggerItem}>
            <Card className="flex h-full flex-col p-6 shadow-sm ring-1 ring-navy-950/[0.06] transition hover:shadow-[var(--shadow-soft)] hover:ring-royal-500/15 sm:p-7">
              <motion.div
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-900 text-white shadow-md"
                whileHover={reduce ? undefined : { scale: 1.06 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                <MapPin className="h-5 w-5" aria-hidden />
              </motion.div>
              <h3 className="mt-5 font-display text-xl tracking-tight text-navy-950">Location</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {siteConfig.name} — {siteConfig.addressLine}. Tap for directions; reception can guide you on arrival.
              </p>
              <Button href={mapsLink} variant="outline" className="mt-5 w-full justify-center gap-2" size="md">
                Directions
                <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden />
              </Button>
            </Card>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
