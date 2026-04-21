import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

const title = `Page not found | ${siteConfig.name}`;

export const marketingNotFoundMetadata: Metadata = {
  title: { absolute: title },
  description:
    "This URL is not part of Earnest Scholars Math Academy. Use the links below to find courses, the blog, or book a free assessment in Ravet, Pune.",
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
};
