"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarCheck2, MessageCircle, Phone } from "lucide-react";
import { GA4_EVENTS, GA4_PARAMS } from "@/lib/analytics/ga4-events";
import { sendGa4Event } from "@/lib/analytics/send-ga4-event";
import { cn } from "@/lib/utils";

export type FloatingLeadActionsProps = {
  callHref: string;
  whatsappHref: string;
  assessmentHref?: string;
  /** Hide diagnostic FAB on `/assessment` (user is already there). */
  hideAssessment?: boolean;
  className?: string;
};

/**
 * Vertical FAB cluster — WhatsApp, Call, optional Assessment (fixed bottom-right).
 */
export function FloatingLeadActions({
  callHref,
  whatsappHref,
  assessmentHref = "/assessment",
  hideAssessment = false,
  className,
}: FloatingLeadActionsProps) {
  const reduce = useReducedMotion();

  return (
    <div
      className={cn(
        "pointer-events-none fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-3 z-30 flex flex-col gap-3 sm:right-4 md:right-6",
        className,
      )}
    >
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto flex flex-col gap-3"
      >
        <motion.div whileHover={reduce ? undefined : { y: -2, scale: 1.04 }} transition={{ duration: 0.22 }}>
          <Link
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            onClick={() =>
              sendGa4Event(GA4_EVENTS.clickWhatsapp, {
                [GA4_PARAMS.placement]: "fab",
                [GA4_PARAMS.ctaId]: "fab_whatsapp",
                [GA4_PARAMS.linkUrl]: whatsappHref,
              })
            }
            className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-[0_14px_40px_rgba(5,150,105,0.35)] ring-1 ring-white/25 transition-shadow hover:shadow-lg"
          >
            <MessageCircle className="h-5 w-5" />
          </Link>
        </motion.div>
        <motion.div whileHover={reduce ? undefined : { y: -2, scale: 1.04 }} transition={{ duration: 0.22 }}>
          <a
            href={callHref}
            aria-label="Call"
            onClick={() =>
              sendGa4Event(GA4_EVENTS.clickToCall, {
                [GA4_PARAMS.placement]: "fab",
                [GA4_PARAMS.ctaId]: "fab_call",
                [GA4_PARAMS.linkUrl]: callHref,
              })
            }
            className="grid h-12 w-12 place-items-center rounded-2xl bg-navy-950 text-white shadow-[var(--shadow-soft)] ring-1 ring-white/15 transition-colors hover:bg-navy-900"
          >
            <Phone className="h-5 w-5" />
          </a>
        </motion.div>
        {!hideAssessment ? (
          <motion.div whileHover={reduce ? undefined : { y: -2, scale: 1.04 }} transition={{ duration: 0.22 }}>
            <Link
              href={assessmentHref}
              aria-label="Book free maths diagnostic"
              onClick={() =>
                sendGa4Event(GA4_EVENTS.selectCta, {
                  [GA4_PARAMS.placement]: "fab",
                  [GA4_PARAMS.ctaId]: "fab_diagnostic",
                  [GA4_PARAMS.linkUrl]: assessmentHref,
                  [GA4_PARAMS.linkType]: "internal",
                })
              }
              className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-accent-500 to-accent-600 text-white shadow-[0_14px_40px_rgba(225,29,72,0.3)] ring-1 ring-white/20 transition-shadow hover:shadow-lg"
            >
              <CalendarCheck2 className="h-5 w-5" />
            </Link>
          </motion.div>
        ) : null}
      </motion.div>
    </div>
  );
}
