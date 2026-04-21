export const siteConfig = {
  name: "Earnest Scholars Math Academy",
  tagline: "Foundation for Mathematical & Logical Excellence",
  shortName: "Earnest Scholars",
  description:
    "Premium mathematics coaching in Ravet, Pune—led by Dr. Aryani Gangadhara (PhD Mathematics, Associate Professor, 22+ years in teaching and research). Concept-first programmes for school maths (Classes 8–12), Olympiads, scholarships, engineering maths, and placement aptitude—diagnostic-honest, small-batch, and focused on measurable outcomes.",
  url: "https://earnestscholarsacademy.com",
  phoneDisplay: "+91 — —",
  phoneE164: "+91",
  whatsappE164: "91", // digits only after country code, no +
  email: "admissions@earnestscholars.in",
  addressLine: "Ravet, Pune, Maharashtra",
  mapsQuery: "Ravet Pune",
  /** 1200×630 recommended; descriptive social preview — see `OG_IMAGE_RECOMMENDED` in `@/lib/image-seo` */
  ogImage: "/og-default.jpg",
  /** Header/footer brand mark under `public/` (e.g. wordmark or lockup) */
  logoSrc: "/images/logo.png",
  logoAlt: "Earnest Scholars Math Academy",
  /** Faculty portrait (`public/images/profile.jpeg`) — hero, /dr-aryani, articles */
  drAryaniProfileSrc: "/images/profile.jpeg",
  /** Thin strip above the main nav (empty string to hide) */
  headerAnnouncement:
    "Free maths diagnostic for new families — book during Mon–Sat visit hours in Ravet, Pune.",
  /** Shown on Contact page — replace with final reception hours when confirmed */
  contactVisit: {
    headline: "Visit & call hours (typical)",
    lines: [
      "Mon–Sat · 10:00 am – 7:00 pm (last enquiry slot ~6:30 pm)",
      "Sundays · Closed — WhatsApp messages are queued for Monday",
      "Walk-ins welcome; priority given to families with a booked assessment slot.",
    ],
    responseNote: "We aim to reply on WhatsApp within a few hours on working days.",
  },
} as const;

export type NavItem = { label: string; href: string };

/** Header: primary links + optional courses mega-dropdown */
export type HeaderNavEntry =
  | { kind: "link"; label: string; href: string }
  | { kind: "courses" };

export const headerNavEntries: HeaderNavEntry[] = [
  { kind: "link", label: "Home", href: "/" },
  { kind: "link", label: "About", href: "/about" },
  { kind: "link", label: "Dr. Aryani", href: "/dr-aryani" },
  { kind: "courses" },
  { kind: "link", label: "Assessment", href: "/assessment" },
  { kind: "link", label: "Results", href: "/results" },
  { kind: "link", label: "Blog", href: "/blog" },
  { kind: "link", label: "Contact", href: "/contact" },
];

/** Footer-only discovery links (not duplicated in main header) */
export const resourceNav: NavItem[] = [
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
];

/** Flat list for sitemaps / legacy — primary header links only */
export const primaryNav: NavItem[] = headerNavEntries.flatMap((e) =>
  e.kind === "link"
    ? [{ label: e.label, href: e.href }]
    : [{ label: "Courses", href: "/courses" }],
);

/** Combined quick reference (e.g. internal tools) */
export const mainNav: NavItem[] = [...primaryNav, ...resourceNav];

export type SocialNetwork = "youtube" | "instagram" | "facebook" | "linkedin";

export type SocialLink = {
  network: SocialNetwork;
  label: string;
  href: string;
};

/** Replace `#` hrefs with real profiles before launch */
export const socialLinks: readonly SocialLink[] = [
  { network: "youtube", label: "YouTube", href: "#" },
  { network: "instagram", label: "Instagram", href: "#" },
  { network: "facebook", label: "Facebook", href: "#" },
  { network: "linkedin", label: "LinkedIn", href: "#" },
];
