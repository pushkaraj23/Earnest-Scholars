import type { CourseEntry } from "@/lib/courses-data";
import { courseCategories } from "@/lib/courses-data";
import type { CoursePageDetail } from "@/lib/course-page-detail";
import { breadcrumbListNode } from "@/lib/seo/schema/breadcrumb";
import { jsonLdDocument } from "@/lib/seo/schema/context";
import { faqMainEntity, faqPageNode } from "@/lib/seo/schema/faq";
import { schoolGraphId, schemaBaseUrl } from "@/lib/seo/schema/ids";

/** Course detail URL — matches visible breadcrumbs + page content. */
export function coursePageJsonLdDocument(course: CourseEntry, detail: CoursePageDetail) {
  const base = schemaBaseUrl();
  const pageUrl = `${base}/courses/${course.slug}`;
  const teaches = detail.topicModules.flatMap((m) => m.items).slice(0, 24);

  const courseNode = {
    "@type": "Course",
    "@id": `${pageUrl}#course`,
    name: course.title,
    description: course.description,
    url: pageUrl,
    provider: { "@id": schoolGraphId() },
    educationalLevel: courseCategories[course.category],
    ...(teaches.length ? { teaches } : {}),
  };

  const faqEntity = faqMainEntity(
    detail.faq.map((item) => ({ question: item.question, answer: item.answer })),
  );

  return jsonLdDocument([
    breadcrumbListNode([
      { name: "Home", pathname: "/" },
      { name: "Courses", pathname: "/courses" },
      { name: course.title, pathname: `/courses/${course.slug}` },
    ]),
    courseNode,
    faqPageNode(faqEntity),
  ]);
}
