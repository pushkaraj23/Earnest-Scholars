import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  Camera,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PlayCircle,
  UsersRound,
} from "lucide-react";
import {
  siteConfig,
  primaryNav,
  resourceNav,
  socialLinks,
  type SocialNetwork,
} from "@/lib/site-config";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import { courses } from "@/lib/courses-data";
import { telHref, waHref } from "@/lib/contact-links";

/** Stand-in icons (Lucide brand icons vary by package build); swap for SVG marks if needed */
const socialIcon = (network: SocialNetwork) => {
  const className = "h-4 w-4";
  switch (network) {
    case "youtube":
      return <PlayCircle className={className} aria-hidden />;
    case "instagram":
      return <Camera className={className} aria-hidden />;
    case "facebook":
      return <UsersRound className={className} aria-hidden />;
    case "linkedin":
      return <Briefcase className={className} aria-hidden />;
    default:
      return null;
  }
};

const footerCourses = courses.slice(0, 8);

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-950 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        aria-hidden
      >
        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-royal-600/25 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-accent-600/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,22,40,0)_0%,rgba(10,22,40,0.55)_45%,rgba(10,22,40,0.92)_100%)]" />
      </div>

      <Container className="relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link href="/" className="group inline-block max-w-full">
              <Image
                src={siteConfig.logoSrc}
                alt={siteConfig.logoAlt}
                width={772}
                height={227}
                sizes="(max-width: 640px) 320px, 400px"
                className="h-auto w-auto max-h-14 max-w-[min(380px,92vw)] object-contain object-left opacity-95 transition-opacity duration-300 group-hover:opacity-100 sm:max-h-16 sm:max-w-[min(420px,94vw)]"
              />
              <span className="sr-only">
                {siteConfig.name} — {siteConfig.tagline}
              </span>
            </Link>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/75">
              Premium mathematics coaching in Ravet and Pune—led by{" "}
              <span className="font-semibold text-white/90">Dr. Aryani Gangadhara</span>.
              School maths, Olympiads, scholarships, engineering mathematics, and aptitude—built on
              fundamentals, discipline, and measurable progress.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
                Quick links
              </p>
              <ul className="mt-5 space-y-2.5">
                {primaryNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm font-semibold text-white/80 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {resourceNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm font-semibold text-white/65 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
                Courses
              </p>
              <ul className="mt-5 space-y-2.5">
                <li>
                  <Link
                    href="/courses"
                    className="text-sm font-semibold text-royal-300 transition-colors hover:text-white"
                  >
                    All programmes →
                  </Link>
                </li>
                {footerCourses.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/courses/${c.slug}`}
                      className="text-sm font-semibold text-white/75 transition-colors hover:text-white"
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
                Contact
              </p>
              <ul className="mt-5 space-y-4 text-sm font-semibold text-white/80">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-300" aria-hidden />
                  <span className="leading-snug">{siteConfig.addressLine}</span>
                </li>
                <li>
                  <a
                    href={telHref()}
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-royal-300" aria-hidden />
                    {siteConfig.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={waHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-300" aria-hidden />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-2 break-all transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-royal-300" aria-hidden />
                    {siteConfig.email}
                  </a>
                </li>
              </ul>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
                Follow
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {socialLinks.map((s) => (
                  <li key={s.network}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white/90 ring-1 ring-white/15 transition hover:bg-white/18 hover:text-white"
                    >
                      {socialIcon(s.network)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 rounded-[2rem] border border-white/10 bg-gradient-to-r from-white/[0.07] via-white/[0.04] to-royal-600/15 p-8 ring-1 ring-white/10 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-display text-2xl tracking-tight text-white">
                Start with a free diagnostic
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Book the assessment to map strengths and gaps—then choose the right programme with
                confidence.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Link
                href="/assessment"
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-accent-500 to-accent-600 px-7 py-3.5 text-center text-sm font-semibold text-white shadow-[0_18px_55px_rgba(225,29,72,0.28)] transition hover:-translate-y-0.5",
                  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/25",
                )}
              >
                Book Free Assessment
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-2xl bg-white/10 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
              >
                Contact office
              </Link>
            </div>
          </div>
        </div>

        <nav
          aria-label="Flagship maths programmes"
          className="mt-12 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-10 text-sm font-semibold text-white/70"
        >
          <Link href="/courses/class-10-maths" className="transition-colors hover:text-white">
            Class 10 maths coaching
          </Link>
          <Link href="/courses/olympiad-maths" className="transition-colors hover:text-white">
            Olympiad coaching Pune
          </Link>
          <Link href="/courses/scholarship-exams" className="transition-colors hover:text-white">
            Scholarship coaching
          </Link>
          <Link href="/courses/aptitude-placement" className="transition-colors hover:text-white">
            Aptitude for placements
          </Link>
          <Link href="/courses/engineering-maths" className="transition-colors hover:text-white">
            Engineering maths tuition
          </Link>
          <Link href="/dr-aryani" className="transition-colors hover:text-white">
            Dr Aryani profile
          </Link>
          <Link href="/assessment" className="transition-colors hover:text-white">
            Free maths diagnostic
          </Link>
          <Link href="/blog" className="transition-colors hover:text-white">
            Maths blog
          </Link>
          <Link href="/contact" className="transition-colors hover:text-white">
            Contact & visit
          </Link>
          <Link href="/results" className="transition-colors hover:text-white">
            Student results
          </Link>
          <Link href="/testimonials" className="transition-colors hover:text-white">
            Testimonials
          </Link>
        </nav>

        <div
          className="mt-12 h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent"
          aria-hidden
        />

        <div className="mt-8 flex flex-col gap-4 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="max-w-md text-white/40 sm:text-right">
            Replace placeholder phone, WhatsApp, and social URLs in{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white/60">
              site-config
            </code>{" "}
            before launch.
          </p>
        </div>
      </Container>
    </footer>
  );
}
