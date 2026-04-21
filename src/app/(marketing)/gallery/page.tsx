import { GalleryHero } from "@/components/gallery/gallery-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { PageFaqSection } from "@/components/seo/page-faq-section";
import { marketingMetadataFor } from "@/lib/seo/page-metadata-registry";
import { galleryPageFaqItems, galleryPageJsonLdDocument } from "@/lib/gallery-page-faq";
import { GalleryView } from "@/components/gallery/gallery-view";
import { GalleryHighlightsStrip } from "@/components/gallery/gallery-highlights-strip";
import { GalleryCta } from "@/components/gallery/gallery-cta";
import { InternalDiscoveryStrip } from "@/components/seo/internal-discovery-strip";
import { trustSurfaceCrossLinks } from "@/lib/internal-linking";
export const metadata = marketingMetadataFor("/gallery");

export default function GalleryPage() {
  return (
    <div className="relative">
      <JsonLd data={galleryPageJsonLdDocument()} />
      <GalleryHero />
      <GalleryView />
      <GalleryHighlightsStrip />
      <PageFaqSection
        variant="subtle"
        title="Gallery — practical questions"
        subtitle="What stills can and cannot tell you—and how to plan a visit or assessment after browsing."
        items={galleryPageFaqItems}
      />
      <InternalDiscoveryStrip
        variant="compact"
        title="After the tour"
        intro="Still frames help—but families usually want proof, voices, and a concrete next step."
        links={trustSurfaceCrossLinks("gallery")}
      />
      <GalleryCta />
    </div>
  );
}
