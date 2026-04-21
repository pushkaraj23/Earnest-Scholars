import { waHref } from "@/lib/contact-links";
import { getCourseBySlug } from "@/lib/courses-data";

/**
 * Conversion / organic-search CTA helpers for the vertical FAB (`FloatingLeadActions`).
 * WhatsApp prefill varies by route; diagnostic FAB is hidden on `/assessment`.
 */

export const waPrefills = {
  defaultService:
    "Hi Earnest Scholars — I found you while searching for maths coaching in Pune/Ravet. I'd like guidance on programmes and the free diagnostic.",
  assessmentPage:
    "Hi Earnest Scholars — I'm on the assessment page and would like help booking a free diagnostic slot (or a call-back).",
  contactPage:
    "Hi Earnest Scholars — I'm on your contact page and would like a call-back about admissions.",
  coursesHub:
    "Hi Earnest Scholars — I'm comparing maths programmes on your site. I have a few questions before I book the diagnostic.",
  courseInterest: (courseTitle: string) =>
    `Hi Earnest Scholars — I'm interested in "${courseTitle}". Please share diagnostic slots and batch options.`,
  demoSession:
    "Hi Earnest Scholars — I'd like to book a short demo or orientation for maths coaching. Please share available slots.",
  blogIndex:
    "Hi Earnest Scholars — I found you through your maths blog and would like a calm view on coaching options in Ravet/Pune.",
  blogArticle: (slug: string, title?: string) => {
    const ref = title ? `“${title}”` : `your article (/blog/${slug})`;
    return `Hi Earnest Scholars — I read ${ref} on your site and would like to discuss whether structured coaching makes sense for us. No rush—happy to align on a good time.`;
  },
  midArticleSoft:
    "Hi Earnest Scholars — I'd like a quick sense of whether the free diagnostic is the right next step for my child's level.",
} as const;

export type MarketingLeadLayerResolved = {
  floatingWhatsappHref: string;
  hideAssessmentFab: boolean;
};

export function marketingLeadLayerConfig(pathname: string): MarketingLeadLayerResolved {
  const path = pathname || "/";

  if (path === "/assessment") {
    return {
      floatingWhatsappHref: waHref(waPrefills.assessmentPage),
      hideAssessmentFab: true,
    };
  }

  if (path === "/contact") {
    return {
      floatingWhatsappHref: waHref(waPrefills.contactPage),
      hideAssessmentFab: false,
    };
  }

  const courseDetailMatch = /^\/courses\/([^/]+)$/.exec(path);
  if (courseDetailMatch) {
    const course = getCourseBySlug(courseDetailMatch[1]);
    if (course) {
      const waMsg = waPrefills.courseInterest(course.title);
      return {
        floatingWhatsappHref: waHref(waMsg),
        hideAssessmentFab: false,
      };
    }
  }

  if (path.startsWith("/blog")) {
    const slug = path.startsWith("/blog/") ? path.slice("/blog/".length) : "";
    const waMsg =
      path === "/blog" || path === "/blog/" ? waPrefills.blogIndex : waPrefills.blogArticle(slug);

    return {
      floatingWhatsappHref: waHref(waMsg),
      hideAssessmentFab: false,
    };
  }

  if (path === "/courses") {
    return {
      floatingWhatsappHref: waHref(waPrefills.coursesHub),
      hideAssessmentFab: false,
    };
  }

  return {
    floatingWhatsappHref: waHref(waPrefills.defaultService),
    hideAssessmentFab: false,
  };
}
