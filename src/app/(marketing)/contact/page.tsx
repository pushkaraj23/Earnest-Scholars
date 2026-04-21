import { ContactEnquiryForm } from "@/components/contact/contact-enquiry-form";
import { ContactFinalCta } from "@/components/contact/contact-final-cta";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactHoursFaq } from "@/components/contact/contact-hours-faq";
import { ContactMapSection } from "@/components/contact/contact-map-section";
import { ContactMethodCards } from "@/components/contact/contact-method-cards";
import { ContactMobileDock } from "@/components/contact/contact-mobile-dock";
import { InternalDiscoveryStrip } from "@/components/seo/internal-discovery-strip";
import { contactPageDiscoveryLinks } from "@/lib/internal-linking";
import { ContactStickyAside } from "@/components/contact/contact-sticky-aside";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/seo/json-ld";
import { marketingMetadataFor } from "@/lib/seo/page-metadata-registry";
import { contactPageJsonLdDocument } from "@/lib/seo/schema/contact-page";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export const metadata = marketingMetadataFor("/contact");

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactPageJsonLdDocument()} />
      <ContactMobileDock />
      <ContactHero />
      <ContactMethodCards />

      <section className={cn("bg-gradient-to-b from-white to-navy-50/30", SECTION_Y)}>
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <ContactEnquiryForm />
            </div>
            <ContactStickyAside className="lg:col-span-5" />
          </div>
        </Container>
      </section>

      <InternalDiscoveryStrip
        variant="compact"
        title="Explore before you visit"
        intro="If you are comparing centres in Pune, these pages answer the questions families usually ask after the first message."
        links={contactPageDiscoveryLinks()}
      />

      <ContactMapSection />
      <ContactHoursFaq />
      <ContactFinalCta />
    </>
  );
}
