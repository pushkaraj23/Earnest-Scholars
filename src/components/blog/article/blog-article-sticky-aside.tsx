import Link from "next/link";
import { BookOpen, GraduationCap, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { demoWaHref, telHref, waHref } from "@/lib/contact-links";
import { waPrefills } from "@/lib/conversion-cta";
import { featuredProgrammeQuickLinks } from "@/lib/internal-linking";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { BlogArticleShareClient } from "@/components/blog/article/blog-article-share-client";

type Props = {
  canonicalUrl: string;
  title: string;
  slug: string;
  className?: string;
};

export function BlogArticleStickyAside({ canonicalUrl, title, slug, className }: Props) {
  const waCoaching = waHref(waPrefills.blogArticle(slug, title));
  return (
    <aside className={cn("hidden min-h-0 lg:block", className)}>
      <div className="sticky top-36 space-y-6">
        <div className="flex justify-end">
          <BlogArticleShareClient canonicalUrl={canonicalUrl} title={title} slug={slug} layout="rail" />
        </div>

        <Card className="space-y-4 p-6 shadow-[var(--shadow-soft)] ring-1 ring-navy-950/[0.06]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">If this article helped</p>
          <p className="font-display text-lg tracking-tight text-navy-950">Check fit without committing</p>
          <p className="text-xs leading-relaxed text-muted">
            Articles answer &quot;how to study&quot;; a diagnostic answers &quot;where your child is today.&quot; No obligation
            beyond an honest conversation.
          </p>
          <div className="flex flex-col gap-2">
            <Button href="/assessment" size="md" className="w-full justify-center">
              Free diagnostic
            </Button>
            <Button href="/courses" variant="secondary" size="md" className="w-full justify-center gap-2">
              <GraduationCap className="h-4 w-4" aria-hidden />
              Browse programmes
            </Button>
            <Button href="/contact" variant="outline" size="md" className="w-full justify-center gap-2">
              <Phone className="h-4 w-4" aria-hidden />
              Contact
            </Button>
            <Button href={waCoaching} variant="ghost" size="md" className="w-full justify-center gap-2">
              <MessageCircle className="h-4 w-4" aria-hidden />
              WhatsApp a question
            </Button>
          </div>
          <p className="border-t border-navy-950/10 pt-4 text-xs leading-relaxed text-muted">
            Prefer a short orientation first?{" "}
            <Link href={demoWaHref()} className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              Request a demo slot
            </Link>{" "}
            ·{" "}
            <a href={telHref()} className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              {siteConfig.phoneDisplay}
            </a>
          </p>
        </Card>

        <Card className="space-y-3 p-5 ring-1 ring-navy-950/[0.05]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Popular programmes</p>
          <ul className="space-y-2 text-sm">
            {featuredProgrammeQuickLinks().map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-semibold text-royal-800 underline-offset-2 hover:text-navy-950 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="flex items-start gap-3 p-5 ring-1 ring-navy-950/[0.05]">
          <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-royal-600" aria-hidden />
          <p className="text-sm leading-relaxed text-muted">
            Articles complement classroom work—they don&apos;t replace diagnosis. Use them as reading between
            sessions, then validate understanding with problems.
          </p>
        </Card>
      </div>
    </aside>
  );
}
