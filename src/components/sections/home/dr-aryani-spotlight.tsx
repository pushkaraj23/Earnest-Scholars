"use client";

import Image from "next/image";
import { ArrowRight, Award, Building2, GraduationCap, Microscope } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { SECTION_Y } from "@/lib/design-system";
import { drAryaniHero } from "@/lib/dr-aryani-content";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const aryaniPortraitAlt =
  "Dr. Aryani Gangadhara, PhD mathematics educator at Earnest Scholars Math Academy, Ravet Pune";

const credentials = [
  { label: "PhD in Mathematics", icon: GraduationCap },
  { label: "22+ years teaching, research & training", icon: Award },
  { label: "Associate Professor (higher education)", icon: Building2 },
  { label: "Peer-reviewed research · industry-aligned programmes", icon: Microscope },
] as const;

export function DrAryaniSpotlightSection() {
  return (
    <section className={cn("relative bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Faculty authority"
          title="Meet Dr. Aryani Gangadhara"
          subtitle="PhD mathematician and Associate Professor—leading Earnest Scholars with the same concept-first standards she applies in research and university classrooms."
          titleUnderline
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <FadeIn className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy-950 via-navy-900 to-royal-800 p-2 shadow-[var(--shadow-glow)] ring-1 ring-white/10">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.65rem] bg-navy-900 ring-1 ring-white/10">
                <Image
                  src={siteConfig.drAryaniProfileSrc}
                  alt={aryaniPortraitAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/35 to-navy-950/10" />
                <div className="relative flex h-full flex-col justify-end p-8 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                    Faculty portrait
                  </p>
                  <p className="mt-3 font-display text-2xl tracking-tight">Dr. Aryani Gangadhara</p>
                  <p className="mt-2 text-sm text-white/75">{drAryaniHero.credentialsLine}</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <div className="lg:col-span-7">
            <FadeIn delay={0.06}>
              <h3 className="font-display text-2xl tracking-tight text-navy-950">
                Qualifications &amp; credibility
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted">{drAryaniHero.summary}</p>
            </FadeIn>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {credentials.map((c, idx) => (
                <FadeIn key={c.label} delay={0.08 + idx * 0.04}>
                  <li className="flex items-start gap-3 rounded-2xl bg-navy-50/80 p-4 ring-1 ring-navy-950/10">
                    <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-royal-600 ring-1 ring-navy-950/10">
                      <c.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <Tag variant="royal" className="text-[11px]">
                        Credential
                      </Tag>
                      <p className="text-sm font-semibold leading-snug text-navy-950">{c.label}</p>
                    </div>
                  </li>
                </FadeIn>
              ))}
            </ul>

            <FadeIn delay={0.2}>
              <Button href="/dr-aryani" size="lg" className="mt-10 gap-2">
                Know more about Dr. Aryani
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </FadeIn>
          </div>
        </div>
      </Container>
    </section>
  );
}
