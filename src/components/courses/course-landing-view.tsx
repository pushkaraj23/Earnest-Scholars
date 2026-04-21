import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  HeartHandshake,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { IconHighlightCard } from "@/components/ui/icon-highlight-card";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { CtaBanner } from "@/components/ui/cta-banner";
import { CourseDetailHero } from "@/components/courses/course-detail-hero";
import { CourseLocationContext } from "@/components/courses/course-location-context";
import { telHref, waHref } from "@/lib/contact-links";
import type { CourseEntry } from "@/lib/courses-data";
import { courseCategoryMeta, getCourseBySlug } from "@/lib/courses-data";
import { relatedBlogArticlesForCourse } from "@/lib/internal-linking";
import { JsonLd } from "@/components/seo/json-ld";
import type { CoursePageDetail } from "@/lib/course-page-detail";
import { coursePageJsonLdDocument } from "@/lib/seo/schema/course-document";
import { SECTION_Y } from "@/lib/design-system";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type Props = {
  course: CourseEntry;
  detail: CoursePageDetail;
};

const teachingIcons = [BookOpen, ClipboardCheck, Target, MessageSquare, BarChart3, Users] as const;
const whyIcons = [Sparkles, ShieldCheck, HeartHandshake, Target] as const;

export function CourseLandingView({ course, detail }: Props) {
  const blogReads = relatedBlogArticlesForCourse(course.slug);

  return (
    <div className="relative">
      <JsonLd data={coursePageJsonLdDocument(course, detail)} />

      <CourseDetailHero course={course} pageH1={detail.pageH1} />

      <CourseLocationContext courseTitle={course.title} />

      {/* Who this is for */}
      <section className={cn("bg-gradient-to-b from-white via-navy-50/40 to-white", SECTION_Y)}>
        <Container>
          <SectionHeading
            eyebrow="Fit"
            title="Who this course is for"
            subtitle="Scan these profiles—if one sounds like your child (or you), the next step is a diagnostic conversation and assessment."
            titleUnderline
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {detail.whoForCards.map((c, idx) => (
              <Card
                key={`${c.title}-${idx}`}
                className="group p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
              >
                <span className="inline-grid h-10 w-10 place-items-center rounded-xl bg-navy-950 text-sm font-bold text-white ring-1 ring-white/15">
                  {idx + 1}
                </span>
                <h3 className="mt-5 font-display text-lg tracking-tight text-navy-950">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{c.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Topics */}
      <section className={cn("border-y border-navy-950/10 bg-white", SECTION_Y)}>
        <Container>
          <SectionHeading
            eyebrow="Curriculum map"
            title="What students will learn"
            subtitle="Topic clusters reflect how we teach—not a dry syllabus dump. Exact sequencing adapts to board, semester, and diagnostic results."
            titleUnderline
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {detail.topicModules.map((mod) => (
              <Card
                key={mod.title}
                className="group h-full border-navy-950/10 p-7 ring-1 ring-navy-950/[0.05] transition duration-300 hover:border-royal-500/30"
              >
                <h3 className="font-display text-xl tracking-tight text-navy-950">{mod.title}</h3>
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted">
                  {mod.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal-500" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Teaching approach */}
      <section className={cn("bg-gradient-to-b from-navy-50/60 to-white", SECTION_Y)}>
        <Container>
          <SectionHeading
            eyebrow="Pedagogy"
            title="Our teaching approach"
            subtitle="Earnest Scholars runs on disciplined practice loops—built for understanding first, performance second."
            titleUnderline
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {detail.teachingPillars.map((p, idx) => {
              const Icon = teachingIcons[idx] ?? BookOpen;
              return (
                <IconHighlightCard
                  key={p.title}
                  icon={<Icon className="h-6 w-6" aria-hidden />}
                  title={p.title}
                  description={p.description}
                  tone={idx % 2 === 1 ? "soft" : "default"}
                />
              );
            })}
          </div>
        </Container>
      </section>

      {/* Why choose */}
      <section className={cn("bg-white", SECTION_Y)}>
        <Container>
          <SectionHeading
            eyebrow="Differentiation"
            title={`Why choose ${course.title} with us`}
            subtitle="Parents compare institutes on trust signals—not adjectives. These are the standards we protect in every batch."
            titleUnderline
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {detail.whyChoose.map((w, idx) => {
              const Icon = whyIcons[idx] ?? Sparkles;
              return (
                <IconHighlightCard
                  key={w.title}
                  icon={<Icon className="h-6 w-6" aria-hidden />}
                  title={w.title}
                  description={w.description}
                  tone={idx % 2 === 1 ? "soft" : "default"}
                />
              );
            })}
          </div>
        </Container>
      </section>

      {/* Assessment process */}
      <section className={cn("relative overflow-hidden bg-navy-950 text-white", SECTION_Y)}>
        <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden>
          <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-royal-600/25 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-accent-600/20 blur-3xl" />
        </div>
        <Container className="relative">
          <SectionHeading
            eyebrow="Evaluation"
            title="Assessment & evaluation process"
            subtitle="Diagnostics are not a sales gimmick—they are how we protect student time and parent expectations."
            className="[&_h2_span]:from-white [&_h2_span]:via-white [&_h2_span]:to-royal-200 [&_p:first-of-type]:text-royal-200 [&_p:last-of-type]:text-white/75"
          />
          <ol className="mx-auto mt-14 max-w-2xl space-y-10">
            {detail.assessmentSteps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/10 text-sm font-bold text-white ring-1 ring-white/20">
                  {i + 1}
                </span>
                <div className={cn(i < detail.assessmentSteps.length - 1 && "border-b border-white/10 pb-10")}>
                  <h3 className="font-display text-lg tracking-tight text-white sm:text-xl">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Benefits */}
      <section className={cn("bg-gradient-to-b from-white to-navy-50/50", SECTION_Y)}>
        <Container>
          <SectionHeading
            eyebrow="Outcomes"
            title="Expected benefits"
            subtitle="We sell process and standards—not magic. These are the outcomes families typically care about most."
            titleUnderline
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {detail.benefitCards.map((b) => (
              <Card key={b.title} className="h-full p-7 ring-1 ring-navy-950/[0.06] transition hover:-translate-y-1 hover:shadow-md">
                <h3 className="font-display text-lg tracking-tight text-navy-950">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{b.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Parent confidence */}
      <section className={cn("border-t border-navy-950/10 bg-white", SECTION_Y)}>
        <Container>
          <SectionHeading
            eyebrow="Support"
            title="Parent confidence & student support"
            subtitle="Great teaching is not only what happens in class—it is also what happens between classes."
            titleUnderline
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {detail.parentPoints.map((p) => (
              <Card key={p.title} className="border-navy-950/10 bg-navy-50/40 p-8 ring-1 ring-navy-950/[0.04]">
                <h3 className="font-display text-lg tracking-tight text-navy-950">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className={cn("bg-navy-50/40", SECTION_Y)}>
        <Container>
          <SectionHeading
            eyebrow="FAQ"
            title={`${course.title} — common questions`}
            subtitle="Straight answers for parents comparing coaching options in Ravet and Pune."
            titleUnderline
          />
          <div className="mx-auto mt-12 max-w-3xl">
            <FaqAccordion items={detail.faq} />
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className={cn("bg-white", SECTION_Y)}>
        <Container>
          <CtaBanner
            variant="light"
            eyebrow="Next step"
            title={`Check fit for ${course.title}`}
            description={`Tell us you are exploring this programme—we map level, gaps, and batch intensity before fees or travel commitments.`}
            primaryLabel="Book free diagnostic"
            primaryHref="/assessment"
            secondaryLabel="WhatsApp enquiry"
            secondaryHref={waHref(
              `Hi Earnest Scholars — I'd like to book the free diagnostic for ${course.title}.`,
            )}
            tertiaryLabel={`Call ${siteConfig.shortName}`}
            tertiaryHref={telHref()}
          />
        </Container>
      </section>

      {/* Related */}
      <section className={cn("border-t border-navy-950/10 bg-gradient-to-b from-navy-50/50 to-white pb-16 sm:pb-20", "pt-16 sm:pt-20")}>
        <Container>
          <SectionHeading
            eyebrow="Explore more"
            title="Related programmes"
            subtitle="Families often compare adjacent pathways—especially when goals evolve across a school year."
            titleUnderline
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {detail.relatedSlugs
              .map((slug) => getCourseBySlug(slug))
              .filter((rel): rel is NonNullable<typeof rel> => Boolean(rel))
              .map((rel) => (
                <Card key={rel.slug} className="flex h-full flex-col p-7 transition hover:-translate-y-1 hover:shadow-md">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal-700">
                    {courseCategoryMeta[rel.category].eyebrow}
                  </p>
                  <h3 className="mt-3 font-display text-xl tracking-tight text-navy-950">{rel.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{rel.subtitle}</p>
                  <div className="mt-6 flex flex-col gap-2">
                    <Button href={`/courses/${rel.slug}`} variant="outline" size="md" className="justify-center">
                      View programme
                    </Button>
                    <Button href="/assessment" size="md" className="justify-center">
                      Book assessment
                    </Button>
                  </div>
                </Card>
              ))}
          </div>
          <p className="mt-10 text-center">
            <Link
              href="/courses"
              className="text-sm font-semibold text-royal-700 underline decoration-royal-500/35 underline-offset-4 hover:text-navy-950"
            >
              ← Back to all courses
            </Link>
          </p>

          {blogReads.length > 0 ? (
            <div className="mx-auto mt-12 max-w-2xl border-t border-navy-950/10 pt-10 text-center">
              <h3 className="font-display text-lg tracking-tight text-navy-950 sm:text-xl">Related reading on the blog</h3>
              <ul className="mt-6 space-y-5 text-left sm:text-center">
                {blogReads.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm font-semibold text-royal-700 underline-offset-2 hover:underline sm:text-base"
                    >
                      {item.label}
                    </Link>
                    {item.description ? (
                      <p className="mt-1.5 text-sm leading-relaxed text-muted sm:mx-auto sm:max-w-lg">{item.description}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Container>
      </section>
    </div>
  );
}
