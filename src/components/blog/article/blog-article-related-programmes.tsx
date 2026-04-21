import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import type { BlogCategoryId } from "@/lib/blog-placeholder";
import { relatedProgrammesForBlogCategory } from "@/lib/internal-linking";
import { cn } from "@/lib/utils";

export function BlogArticleRelatedProgrammes({
  category,
  className,
}: {
  category: BlogCategoryId;
  className?: string;
}) {
  const links = relatedProgrammesForBlogCategory(category);
  if (links.length === 0) return null;

  return (
    <section className={cn("border-t border-navy-950/10 bg-white py-12 sm:py-14", className)}>
      <Container>
        <h2 className="font-display text-xl tracking-tight text-navy-950 sm:text-2xl">Programmes this topic pairs with</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Articles are for orientation—structured teaching happens inside the right batch. If one of these tracks matches
          your goals, the next honest step is a diagnostic conversation.
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {links.map((item) => (
            <li key={item.href}>
              <Card className="px-4 py-3 ring-1 ring-navy-950/[0.06] transition hover:ring-royal-500/25">
                <Link href={item.href} className="text-sm font-semibold text-royal-800 hover:underline">
                  {item.label}
                </Link>
                {item.description ? <p className="mt-1 max-w-xs text-xs text-muted">{item.description}</p> : null}
              </Card>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted">
          Prefer a plan before you pick a track?{" "}
          <Link href="/assessment" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
            Book the free maths assessment
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
            message the Ravet office
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
