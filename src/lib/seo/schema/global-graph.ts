import { siteConfig, socialLinks } from "@/lib/site-config";
import { schemaTelephoneIfValid } from "@/lib/seo/schema/contact-fields";
import { personDrAryaniGraphId, schemaBaseUrl, schoolGraphId, websiteGraphId } from "@/lib/seo/schema/ids";

function organizationSameAs(): string[] {
  return socialLinks.map((s) => s.href).filter((href) => href.startsWith("http"));
}

/**
 * Sitewide graph (injected once via marketing layout).
 * - Single `EducationalOrganization` + `LocalBusiness` entity to avoid duplicate NAP.
 * - `WebSite` references publisher; **no** `SearchAction` until a real on-site search UI exists.
 */
export function globalSchemaGraphDocument() {
  const base = schemaBaseUrl();
  const sameAs = organizationSameAs();
  const logoUrl = `${base}${siteConfig.ogImage.startsWith("/") ? siteConfig.ogImage : `/${siteConfig.ogImage}`}`;
  const leadEducator = personDrAryaniNode();
  const telephone = schemaTelephoneIfValid();

  const school = {
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": schoolGraphId(),
    name: siteConfig.name,
    alternateName: [siteConfig.shortName, "Earnest Scholars Math Academy Ravet", "maths classes near Ravet Pune"],
    url: base,
    description: siteConfig.description,
    founder: { "@id": personDrAryaniGraphId() },
    image: logoUrl,
    logo: logoUrl,
    email: siteConfig.email,
    ...(telephone ? { telephone } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.addressLine,
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "412101",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 18.6512,
      longitude: 73.7627,
    },
    areaServed: [{ "@type": "City", name: "Pune" }, { "@type": "AdministrativeArea", name: "Pimpri-Chinchwad" }],
    knowsAbout: [
      "Mathematics coaching",
      "Olympiad preparation",
      "Scholarship exam preparation",
      "School mathematics classes 8 to 12",
      "Engineering mathematics",
      "Placement aptitude training",
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
    priceRange: "$$",
    ...(sameAs.length ? { sameAs } : {}),
  };

  const website = {
    "@type": "WebSite",
    "@id": websiteGraphId(),
    url: base,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: { "@id": schoolGraphId() },
    inLanguage: "en-IN",
    /** When you add `/search` + UI, attach: potentialAction: SearchAction targeting query param. */
  };

  return {
    "@context": "https://schema.org",
    "@graph": [school, website, leadEducator],
  };
}

/**
 * Person node — emitted once in the marketing layout `@graph` so `BlogPosting` and `founder`
 * can reference `@id` without duplicating full Person payloads on each URL.
 */
export function personDrAryaniNode() {
  const profileImageUrl = `${schemaBaseUrl()}${siteConfig.drAryaniProfileSrc}`;
  return {
    "@type": "Person",
    "@id": personDrAryaniGraphId(),
    name: "Dr. Aryani Gangadhara",
    jobTitle: "PhD (Mathematics); Associate Professor; Lead educator, Earnest Scholars Math Academy",
    worksFor: { "@id": schoolGraphId() },
    image: profileImageUrl,
    url: `${schemaBaseUrl()}/dr-aryani`,
    description:
      "Mathematics educator and researcher with 22+ years across higher education, competitive coaching, and industry-aligned quantitative training. PhD in Mathematics; Associate Professor; peer-reviewed publications; leads Earnest Scholars Math Academy in Ravet, Pune—school maths (Classes 8–12), Olympiad and scholarship tracks, engineering mathematics, and placement aptitude—with a concept-first, assessment-honest teaching philosophy.",
    knowsAbout: [
      "Mathematics education",
      "Mathematics research",
      "Olympiad mathematics",
      "Scholarship examinations",
      "Engineering mathematics",
      "Quantitative aptitude",
      "STEM higher education",
    ],
  };
}
