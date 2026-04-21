import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { CtaBanner } from "@/components/ui/cta-banner";
import { demoWaHref, telHref, waHref } from "@/lib/contact-links";
import { waPrefills } from "@/lib/conversion-cta";
import type { BlogPostMeta } from "@/lib/blog-placeholder";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function BlogArticleClosing({ post }: { post: BlogPostMeta }) {
  const wa = waHref(waPrefills.blogArticle(post.slug, post.title));

  return (
    <section className={cn("bg-white", SECTION_Y)}>
      <Container className="max-w-4xl">
        <CtaBanner
          variant="navy"
          eyebrow="Earnest Scholars"
          title="Turn this reading into a clear next step"
          description="If the ideas here match what you want at home, a free diagnostic is the calm way to check level and fit—before batch or fee decisions."
          primaryLabel="Free diagnostic"
          primaryHref="/assessment"
          secondaryLabel="WhatsApp a question"
          secondaryHref={wa}
          tertiaryLabel="Call the Ravet centre"
          tertiaryHref={telHref()}
        />

        <Card className="mt-12 flex gap-4 p-6 ring-1 ring-navy-950/[0.06]">
          <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-royal-600" aria-hidden />
          <div>
            <h3 className="font-display text-lg tracking-tight text-navy-950">Comments & discussion</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Threaded comments are not enabled on this template yet. If you want public Q&amp;A, we recommend pairing
              articles with a moderated channel (WhatsApp community, periodic office hours, or a lightweight forum).
            </p>
            <p className="mt-3 text-sm">
              <Link href={demoWaHref()} className="font-semibold text-royal-700 underline-offset-2 hover:underline">
                Request a demo / ask a question
              </Link>
            </p>
          </div>
        </Card>

        <footer className="mt-14 border-t border-navy-950/10 pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Article footer</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {(post.keywords ?? []).map((kw) => (
              <span
                key={kw}
                className="rounded-full bg-navy-950/5 px-3 py-1 text-xs font-semibold text-navy-900 ring-1 ring-navy-950/10"
              >
                {kw}
              </span>
            ))}
          </div>
          <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <Link href="/blog" className="text-royal-700 hover:underline">
              ← All articles
            </Link>
            <Link href="/courses" className="text-navy-950/80 hover:text-royal-800">
              Maths programmes
            </Link>
            <Link href="/assessment" className="text-navy-950/80 hover:text-royal-800">
              Free assessment
            </Link>
            <Link href="/results" className="text-navy-950/80 hover:text-royal-800">
              Results
            </Link>
            <Link href="/dr-aryani" className="text-navy-950/80 hover:text-royal-800">
              Dr. Aryani
            </Link>
            <Link href="/contact" className="text-navy-950/80 hover:text-royal-800">
              Contact
            </Link>
          </nav>
          <p className="mt-6 text-xs text-muted">
            © {new Date().getFullYear()} Earnest Scholars Math Academy · Ravet, Pune.
          </p>
        </footer>
      </Container>
    </section>
  );
}
