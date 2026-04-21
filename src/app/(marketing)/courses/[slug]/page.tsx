import { notFound } from "next/navigation";
import { CourseLandingView } from "@/components/courses/course-landing-view";
import { getCoursePageDetail } from "@/lib/course-page-detail";
import { courses, getCourseBySlug } from "@/lib/courses-data";
import { getCoursePageSeoMetadata } from "@/lib/seo/course-page-seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return {};

  return getCoursePageSeoMetadata(course);
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const detail = getCoursePageDetail(course);

  return <CourseLandingView course={course} detail={detail} />;
}
