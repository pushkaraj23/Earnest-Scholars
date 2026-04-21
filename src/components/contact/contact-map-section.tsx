import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site-config";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.mapsQuery)}&z=14&output=embed`;

export function ContactMapSection() {
  return (
    <section className={cn("bg-navy-50/50", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Visit"
          title="Find us in Ravet, Pune"
          subtitle="Use the map for driving or cab drop-off. If the embed does not load on your network, open Google Maps from the location card above."
          align="left"
          titleUnderline
          className="max-w-2xl"
        />

        <div className="mt-10 overflow-hidden rounded-[2rem] border border-navy-950/10 bg-white shadow-[var(--shadow-soft)] ring-1 ring-navy-950/[0.04]">
          <div className="aspect-[16/10] min-h-[240px] w-full sm:aspect-[21/9] sm:min-h-[280px]">
            <iframe
              title={`Map — ${siteConfig.name}`}
              src={embedSrc}
              className="h-full w-full border-0 grayscale-[0.15] contrast-[1.02]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p className="border-t border-navy-950/10 bg-navy-50/60 px-6 py-4 text-sm leading-relaxed text-muted">
            <strong className="text-navy-950">Parking & entry:</strong> confirm exact building/unit with reception on
            WhatsApp before your first visit—Pune layouts vary by lane.
          </p>
        </div>
      </Container>
    </section>
  );
}
