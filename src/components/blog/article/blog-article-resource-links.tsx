import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BlogResourceLink } from "@/lib/blog-placeholder";
import { cn } from "@/lib/utils";

type Props = {
  links: readonly BlogResourceLink[];
  className?: string;
};

export function BlogArticleResourceLinks({ links, className }: Props) {
  if (!links.length) return null;

  return (
    <section
      className={cn("mt-14 scroll-mt-24 border-t border-navy-950/10 pt-14", className)}
      aria-labelledby="further-reading-heading"
      id="further-reading"
    >
      <h2 id="further-reading-heading" className="font-display text-2xl tracking-tight text-navy-950 sm:text-[1.65rem]">
        Continue with these guides
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        Curated internal links—same teaching voice, adjacent intent. Useful for readers and for a healthy crawl path to
        programmes and diagnostics.
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group flex h-full flex-col rounded-2xl bg-navy-950/[0.03] p-5 ring-1 ring-navy-950/[0.06] transition hover:bg-white hover:ring-navy-950/12"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="font-display text-lg font-medium tracking-tight text-navy-950 group-hover:text-royal-800">
                  {link.label}
                </span>
                <ArrowUpRight
                  className="mt-0.5 h-4 w-4 shrink-0 text-royal-600 opacity-70 transition group-hover:opacity-100"
                  aria-hidden
                />
              </span>
              {link.description ? (
                <span className="mt-2 block text-sm leading-relaxed text-muted">{link.description}</span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
