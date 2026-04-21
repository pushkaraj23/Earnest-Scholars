import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MessageCircle, Phone } from "lucide-react";
import { demoWaHref, telHref, waHref } from "@/lib/contact-links";
import { waPrefills } from "@/lib/conversion-cta";
import type { BlogPostMeta } from "@/lib/blog-placeholder";
import { siteConfig } from "@/lib/site-config";

/** Compact conversion strip for small screens (desktop uses sticky aside). */
export function BlogArticleMobileCta({ post }: { post: BlogPostMeta }) {
  const waCoaching = waHref(waPrefills.blogArticle(post.slug, post.title));

  return (
    <div className="mb-10 lg:hidden">
      <Card className="p-5 shadow-sm ring-1 ring-navy-950/[0.06]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Next step (optional)</p>
        <p className="mt-2 font-display text-lg tracking-tight text-navy-950">See if we&apos;re a fit—no pressure</p>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          If the article resonated, a short diagnostic is usually the calmest way to decide on structured coaching.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Button href="/assessment" size="md" className="w-full justify-center">
            Free diagnostic
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button href="/courses" variant="secondary" size="md" className="justify-center">
              Courses
            </Button>
            <Button href="/contact" variant="outline" size="md" className="justify-center">
              Contact
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button href={waCoaching} variant="ghost" size="md" className="justify-center gap-1.5">
              <MessageCircle className="h-4 w-4" aria-hidden />
              WhatsApp
            </Button>
            <Button href={telHref()} variant="ghost" size="md" className="justify-center gap-1.5">
              <Phone className="h-4 w-4" aria-hidden />
              Call
            </Button>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-muted">
          <Link href={demoWaHref()} className="font-semibold text-royal-700 underline-offset-2 hover:underline">
            Request a demo
          </Link>
          <span className="mx-2">·</span>
          <span>{siteConfig.phoneDisplay}</span>
        </p>
      </Card>
    </div>
  );
}
