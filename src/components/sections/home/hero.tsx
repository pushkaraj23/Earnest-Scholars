import { ArrowRight, Award, BookOpen, Sparkles, Users } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { GA4_EVENTS } from "@/lib/analytics/ga4-events";
import { telHref, waHref } from "@/lib/contact-links";
import { HeroBackdrop } from "@/components/sections/home/hero-backdrop";
import { homeHeroHeaderOverlapClasses } from "@/lib/header-hero-overlap";

const floatCards = [
  { title: "22+ years", subtitle: "Teaching, research & training", icon: Award },
  { title: "Small batches", subtitle: "True attention", icon: Users },
  { title: "Concept-first", subtitle: "Durable mastery", icon: BookOpen },
] as const;

/** Above-the-fold hero as a Server Component — instant text paint for LCP; motion limited to `HeroBackdrop`. */
export function HeroSection() {
  return (
    <section
      className={`relative min-w-0 overflow-hidden mesh-gradient ${homeHeroHeaderOverlapClasses()}`}
    >
      <div className="pointer-events-none absolute inset-0 grid-math-bg opacity-60" />
      <HeroBackdrop />

      <Container className="relative py-14 sm:py-20 lg:py-24">
        <div className="grid min-w-0 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/75 px-4 py-2 text-xs font-semibold text-navy-950 ring-1 ring-navy-950/10 shadow-[var(--shadow-soft)] backdrop-blur-xl sm:text-[13px]">
              <Award className="h-4 w-4 shrink-0 text-royal-600" aria-hidden />
              <span className="leading-snug">
                Dr. Aryani Gangadhara · PhD Mathematics · Associate Professor · Ravet, Pune
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl tracking-tight text-navy-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              Premium Maths Tuition in Ravet &amp; Pune—
              <span className="bg-gradient-to-r from-royal-600 to-navy-800 bg-clip-text text-transparent">
                {" "}
                Led by Dr. Aryani Gangadhara
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              <strong className="font-semibold text-navy-950/90">22+ years</strong> of rigorous
              teaching, a <strong className="font-semibold text-navy-950/90">PhD in Mathematics</strong>
              , and programmes for{" "}
              <strong className="font-semibold text-navy-950/90">Classes 8–12</strong>,{" "}
              <strong className="font-semibold text-navy-950/90">Olympiad &amp; scholarship</strong>{" "}
              tracks, and <strong className="font-semibold text-navy-950/90">aptitude</strong>{" "}
              readiness—built on fundamentals, not shortcuts. Explore{" "}
              <Link href="/courses" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
                maths courses
              </Link>{" "}
              or read our{" "}
              <Link href="/blog" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
                learning guides
              </Link>
              .
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                href="/assessment"
                size="lg"
                variant="accent"
                className="justify-center gap-2 shadow-[0_14px_44px_rgba(225,29,72,0.28)]"
                ga={{
                  event: GA4_EVENTS.selectCta,
                  ctaId: "hero_book_diagnostic",
                  ctaLabel: "Book Free Assessment Test",
                  placement: "home_hero",
                  linkType: "internal",
                }}
              >
                Book Free Assessment Test
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
              <Button
                href={waHref(
                  "Hi Earnest Scholars — I'd like to speak about maths coaching for my child.",
                )}
                target="_blank"
                rel="noreferrer"
                size="lg"
                variant="primary"
                className="justify-center"
                ga={{
                  event: GA4_EVENTS.clickWhatsapp,
                  ctaId: "hero_whatsapp",
                  ctaLabel: "WhatsApp now",
                  placement: "home_hero",
                  linkType: "whatsapp",
                }}
              >
                WhatsApp now
              </Button>
              <Button
                variant="secondary"
                href={telHref()}
                size="lg"
                className="justify-center"
                ga={{
                  event: GA4_EVENTS.clickToCall,
                  ctaId: "hero_call",
                  ctaLabel: "Call now",
                  placement: "home_hero",
                  linkType: "tel",
                }}
              >
                Call now
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap gap-2" aria-label="Trust highlights">
              <Tag variant="royal">Diagnostic-led admissions</Tag>
              <Tag variant="muted">Ravet &amp; Pune</Tag>
              <Tag variant="default">Premium institute standards</Tag>
            </div>
          </div>

          <div className="relative min-w-0 overflow-x-clip lg:col-span-5">
            <div className="relative mx-auto max-w-md min-w-0 lg:max-w-none">
              <div className="relative overflow-hidden rounded-[2rem] bg-white/75 p-5 shadow-[var(--shadow-glow)] ring-1 ring-navy-950/10 backdrop-blur-xl sm:p-6">
                <div className="relative aspect-[4/5] max-h-[520px] overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-royal-700 ring-1 ring-white/15">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_12%,rgba(255,255,255,0.38),transparent_55%)]" />
                  <div className="absolute inset-0 opacity-30 mix-blend-overlay">
                    <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_40%,rgba(255,255,255,0.15)_50%,transparent_60%)]" />
                  </div>
                  <div className="flex h-full flex-col justify-end p-7 text-white sm:p-8">
                    <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold ring-1 ring-white/15">
                      <Sparkles className="h-4 w-4" aria-hidden />
                      Faculty spotlight
                    </div>
                    <p className="mt-5 font-display text-2xl tracking-tight sm:text-3xl">Dr. Aryani Gangadhara</p>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/82">
                      Replace this block with a professional portrait. Composition is tuned for a premium academic
                      brand—not a casual tuition flyer.
                    </p>
                    <Link
                      href="/dr-aryani"
                      className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/20 transition hover:bg-white/15"
                    >
                      View profile
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </div>

                {floatCards.map((c, idx) => (
                  <div
                    key={c.title}
                    className={`${cnFloat(idx)} motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1`}
                  >
                    <div className="flex items-center gap-3 rounded-2xl bg-white/92 p-3 shadow-[var(--shadow-soft)] ring-1 ring-navy-950/10 backdrop-blur-md transition-shadow duration-300 hover:shadow-[0_22px_70px_rgba(15,23,42,0.1)] sm:p-4">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-navy-950 to-royal-600 text-white">
                        <c.icon className="h-5 w-5" aria-hidden />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-navy-950">{c.title}</p>
                        <p className="text-xs font-semibold text-muted">{c.subtitle}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function cnFloat(idx: number) {
  const positions = [
    "absolute -left-2 top-[12%] z-10 max-w-[11rem] sm:-left-4 sm:max-w-[13rem]",
    "absolute -right-1 bottom-[26%] z-10 max-w-[11rem] sm:right-2 sm:max-w-[13rem]",
    "absolute left-[8%] bottom-[8%] z-10 max-w-[11rem] sm:max-w-[13rem]",
  ];
  return positions[idx] ?? positions[0];
}
