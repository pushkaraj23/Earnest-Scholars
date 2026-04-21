import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { blogPosts } from "@/lib/blog-placeholder";
import { courses } from "@/lib/courses-data";
import { PROGRAMME_HUB_LAST_REVIEWED_ISO } from "@/lib/seo/sitemap-dates";

const base = siteConfig.url.replace(/\/$/, "");

type Entry = MetadataRoute.Sitemap[number];

function entry(
  path: string,
  priority: number,
  changeFrequency: Entry["changeFrequency"],
  lastModified?: Date,
): Entry {
  return {
    url: `${base}${path}`,
    ...(lastModified ? { lastModified } : {}),
    changeFrequency,
    priority,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Entry[] = [
    entry("", 1, "weekly"),
    entry("/assessment", 0.95, "weekly"),
    entry("/contact", 0.9, "weekly"),
    entry("/courses", 0.95, "weekly"),
    entry("/dr-aryani", 0.9, "monthly"),
    entry("/about", 0.85, "monthly"),
    entry("/results", 0.8, "monthly"),
    entry("/blog", 0.85, "weekly"),
    entry("/gallery", 0.65, "monthly"),
    entry("/testimonials", 0.7, "monthly"),
  ];

  const programmeHubLastMod = new Date(PROGRAMME_HUB_LAST_REVIEWED_ISO);

  const blogRoutes = blogPosts.map((p) =>
    entry(`/blog/${p.slug}`, p.featured ? 0.75 : 0.65, "weekly", new Date(p.date)),
  );

  const courseRoutes = courses.map((c) => entry(`/courses/${c.slug}`, 0.8, "monthly", programmeHubLastMod));

  /** Deterministic order for stable diffs; split static / courses / blog for future multi-sitemap growth. */
  const merged = [...staticRoutes, ...courseRoutes, ...blogRoutes];
  merged.sort((a, b) => a.url.localeCompare(b.url));
  return merged;
}
