"use client";

import { useState } from "react";
import Image from "next/image";
import { PageBreadcrumbs } from "@/components/about/page-breadcrumbs";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { drAryaniHero } from "@/lib/dr-aryani-content";
import { siteConfig } from "@/lib/site-config";

const PHOTO_PRIMARY = siteConfig.drAryaniProfileSrc;
const PHOTO_FALLBACK = "/images/dr-aryani-hero.svg";

export function DrAryaniHero() {
  const [photoSrc, setPhotoSrc] = useState<string>(PHOTO_PRIMARY);

  return (
    <section className="relative overflow-hidden border-b border-navy-950/10">
      <div className="pointer-events-none absolute inset-0 mesh-gradient" />
      <div className="pointer-events-none absolute inset-0 grid-math-bg opacity-40" />
      <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-royal-500/18 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-accent-500/12 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-navy-950/12 to-transparent"
        aria-hidden
      />

      <Container className="relative pb-12 pt-8 sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-11">
        <PageBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Dr. Aryani Gangadhara", href: "/dr-aryani" },
          ]}
        />

        <div className="mt-6 grid items-center gap-10 lg:mt-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">
              Faculty · Research · Mentorship
            </p>
            <h1 className="mt-4 font-display text-4xl tracking-tight text-navy-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Dr. Aryani Gangadhara — PhD Maths Educator in Pune &amp; Ravet
            </h1>
            <p className="mt-3 text-base font-semibold text-navy-900/90 sm:text-lg">{drAryaniHero.credentialsLine}</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{drAryaniHero.headline}</p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{drAryaniHero.summary}</p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/assessment" size="lg" className="shadow-[0_14px_40px_rgba(37,99,235,0.2)]">
                Book free assessment
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                Contact now
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div
                className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-royal-500/25 via-accent-500/15 to-transparent blur-2xl"
                aria-hidden
              />
              <div className="relative overflow-hidden rounded-[2rem] bg-navy-950 p-2 shadow-[var(--shadow-glow)] ring-1 ring-white/15">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.65rem] bg-navy-900">
                  <Image
                    src={photoSrc}
                    alt="Dr. Aryani Gangadhara, PhD mathematics educator and lead mentor at Earnest Scholars Math Academy, Ravet Pune"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) min(100vw, 28rem), 420px"
                    priority
                    fetchPriority="high"
                    onError={() => {
                      if (photoSrc !== PHOTO_FALLBACK) {
                        setPhotoSrc(PHOTO_FALLBACK);
                      }
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
