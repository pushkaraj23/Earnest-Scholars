"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { telHref, waHref } from "@/lib/contact-links";
import { cn } from "@/lib/utils";

/**
 * Extra mobile prominence for Call + WhatsApp on the contact route only.
 * Sits above the vertical FAB cluster on the right (clear of thumb zone overlap).
 */
export function ContactMobileDock({ className }: { className?: string }) {
  const wa = waHref(
    "Hi Earnest Scholars — I'd like to speak about admissions / maths coaching. Please call me back if needed.",
  );

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-[max(5.5rem,env(safe-area-inset-bottom))] z-[38] flex justify-center px-4 sm:hidden",
        className,
      )}
    >
      <div className="pointer-events-auto flex max-w-md gap-2 rounded-full border border-navy-950/10 bg-white/95 p-2 shadow-[var(--shadow-soft)] ring-1 ring-navy-950/[0.06] backdrop-blur-md">
        <Link
          href={telHref()}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-navy-950 px-4 text-sm font-semibold text-white transition hover:bg-navy-900"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden />
          Call now
        </Link>
        <Link
          href={wa}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-700 px-4 text-sm font-semibold text-white shadow-[0_12px_36px_rgba(5,150,105,0.25)] transition hover:-translate-y-0.5"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
          WhatsApp
        </Link>
      </div>
    </div>
  );
}
