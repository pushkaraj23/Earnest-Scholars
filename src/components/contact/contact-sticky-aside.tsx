import Link from "next/link";
import { Clock, MessageCircle, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/site-config";
import { telHref, waHref } from "@/lib/contact-links";
import { cn } from "@/lib/utils";

const wa = waHref("Hi Earnest Scholars — quick question before I submit the enquiry form.");

const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.mapsQuery)}`;

export function ContactStickyAside({ className }: { className?: string }) {
  return (
    <aside className={cn("space-y-5", className)}>
      <div className="lg:sticky lg:top-28 lg:space-y-5">
        <Card className="border-royal-500/15 bg-gradient-to-br from-royal-50/80 to-white p-6 ring-1 ring-royal-500/20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">Prefer voice?</p>
          <p className="mt-2 font-display text-lg tracking-tight text-navy-950">We pick up during visit hours</p>
          <div className="mt-4 flex flex-col gap-2">
            <Button href={telHref()} size="md" className="w-full justify-center gap-2">
              <Phone className="h-4 w-4" aria-hidden />
              Call {siteConfig.phoneDisplay}
            </Button>
            <Button href={wa} variant="accent" size="md" className="w-full justify-center gap-2">
              <MessageCircle className="h-4 w-4" aria-hidden />
              WhatsApp
            </Button>
          </div>
        </Card>

        <Card className="p-6 ring-1 ring-navy-950/[0.06]">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            <Clock className="h-4 w-4 text-royal-600" aria-hidden />
            Typical response
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{siteConfig.contactVisit.responseNote}</p>
        </Card>

        <Card className="p-6 ring-1 ring-navy-950/[0.06]">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            <Navigation className="h-4 w-4 text-royal-600" aria-hidden />
            Directions
          </p>
          <p className="mt-3 text-sm font-medium text-navy-950">{siteConfig.addressLine}</p>
          <Link
            href={mapsLink}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex text-sm font-semibold text-royal-700 underline-offset-2 hover:underline"
          >
            Open in Google Maps
          </Link>
        </Card>

        <Button href="/assessment" variant="secondary" size="lg" className="hidden w-full justify-center lg:inline-flex">
          Book free assessment
        </Button>
      </div>
    </aside>
  );
}
