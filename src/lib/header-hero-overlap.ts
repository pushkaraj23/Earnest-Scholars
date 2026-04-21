import { siteConfig } from "@/lib/site-config";

/**
 * Pulls the home hero mesh under the transparent sticky header; `pt-*` restores content offset.
 * Tune if announcement strip or nav height changes.
 */
export function homeHeroHeaderOverlapClasses() {
  const hasAnnouncement = siteConfig.headerAnnouncement.trim().length > 0;
  return hasAnnouncement
    ? "-mt-[6.75rem] scroll-mt-[6.75rem] pt-[6.75rem] sm:-mt-[7rem] sm:scroll-mt-[7rem] sm:pt-[7rem]"
    : "-mt-[4.5rem] scroll-mt-[4.5rem] pt-[4.5rem] sm:-mt-[4.75rem] sm:scroll-mt-[4.75rem] sm:pt-[4.75rem]";
}
