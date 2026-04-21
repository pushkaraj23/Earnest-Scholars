import Link from "next/link";
import { ArrowDown, CalendarCheck2, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { demoWaHref, telHref, waHref } from "@/lib/contact-links";

const waAdmissions = waHref(
  "Hi Earnest Scholars — I'd like to discuss admissions / assessment for maths coaching in Ravet, Pune.",
);

export function ContactHero() {
  return (
    <section className="relative overflow-hidden border-b border-navy-950/10">
      <div className="pointer-events-none absolute inset-0 mesh-gradient" />
      <div className="pointer-events-none absolute inset-0 grid-math-bg opacity-30" />

      <Container className="relative py-14 sm:py-18 lg:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">Admissions & support</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl tracking-tight text-navy-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
          Contact Earnest Scholars — maths admissions in Ravet &amp; Pune
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          Parents and students across Pune use this page to reach {siteConfig.shortName} in {siteConfig.addressLine}.
          Admissions are handled transparently under Dr. Aryani Gangadhara’s academic leadership (PhD Mathematics,
          Associate Professor, 22+ years in teaching and research). Choose call, WhatsApp, email, or the enquiry
          form—whichever fits your schedule. Ask about programmes, batch fit, or book a free diagnostic without pressure.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href={telHref()} size="lg" className="justify-center gap-2 sm:min-w-[160px]">
            <Phone className="h-4 w-4" aria-hidden />
            Call now
          </Button>
          <Button href={waAdmissions} variant="accent" size="lg" className="justify-center gap-2 sm:min-w-[180px]">
            <MessageCircle className="h-4 w-4" aria-hidden />
            WhatsApp
          </Button>
          <Button href="/assessment" variant="secondary" size="lg" className="justify-center gap-2 sm:min-w-[200px]">
            <CalendarCheck2 className="h-4 w-4" aria-hidden />
            Book free assessment
          </Button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
          <Link href={demoWaHref()} className="font-semibold text-royal-700 underline-offset-2 hover:underline">
            Request a demo session
          </Link>
          <span className="hidden text-navy-950/20 sm:inline" aria-hidden>
            ·
          </span>
          <Link href="#contact-form" className="inline-flex items-center gap-1.5 font-semibold text-navy-950/80 hover:text-royal-800">
            Skip to form
            <ArrowDown className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </Container>
    </section>
  );
}
