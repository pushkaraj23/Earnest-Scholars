import { Lightbulb, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { waHref } from "@/lib/contact-links";
import { waPrefills } from "@/lib/conversion-cta";

export function ArticleCallout({
  title,
  children,
  variant = "royal",
}: {
  title: string;
  children: React.ReactNode;
  variant?: "royal" | "accent";
}) {
  const isAccent = variant === "accent";
  return (
    <aside
      className={cn(
        "not-prose my-10 rounded-2xl border p-6 sm:p-7",
        isAccent
          ? "border-accent-500/20 bg-gradient-to-br from-accent-500/[0.07] to-white"
          : "border-royal-500/20 bg-gradient-to-br from-royal-500/[0.08] to-white",
      )}
    >
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
        <Lightbulb className={cn("h-4 w-4", isAccent ? "text-accent-600" : "text-royal-600")} aria-hidden />
        {title}
      </p>
      <div className="mt-3 text-base leading-relaxed text-navy-900/90">{children}</div>
    </aside>
  );
}

export function ArticlePullQuote({ children, cite }: { children: React.ReactNode; cite?: string }) {
  return (
    <figure className="not-prose my-12 border-l-[3px] border-royal-500 bg-navy-950/[0.02] py-2 pl-6 pr-4 sm:pl-8">
      <Quote className="h-8 w-8 text-royal-400/90" aria-hidden />
      <blockquote className="mt-4 font-display text-xl italic leading-snug tracking-tight text-navy-950 sm:text-2xl">
        {children}
      </blockquote>
      {cite ? <figcaption className="mt-4 text-sm font-semibold text-muted">{cite}</figcaption> : null}
    </figure>
  );
}

export function ArticleTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="not-prose my-10 overflow-x-auto rounded-2xl border border-navy-950/10 bg-white shadow-sm ring-1 ring-navy-950/[0.04]">
      <table className="w-full min-w-[280px] border-collapse text-left text-sm">
        <caption className="border-b border-navy-950/10 bg-navy-50/80 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.16em] text-muted">
          {caption}
        </caption>
        <thead>
          <tr className="bg-navy-950 text-white">
            {headers.map((h) => (
              <th key={h} className="px-4 py-3 font-display text-sm font-normal tracking-tight">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, i) => (
            <tr key={i} className="border-t border-navy-950/8 odd:bg-white even:bg-navy-50/40">
              {cells.map((c, j) => (
                <td key={j} className="px-4 py-3 text-navy-900/88">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ArticleHighlight({ children }: { children: React.ReactNode }) {
  return <p className="not-prose my-8 text-lg font-medium leading-relaxed text-navy-950 sm:text-xl">{children}</p>;
}

export function MidArticleCta() {
  const waSoft = waHref(waPrefills.midArticleSoft);

  return (
    <div className="not-prose my-12 rounded-[1.35rem] border border-navy-950/10 bg-gradient-to-br from-white via-navy-50/50 to-royal-50/30 p-6 shadow-[var(--shadow-soft)] ring-1 ring-navy-950/[0.04] sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">When you&apos;re ready</p>
      <p className="mt-2 max-w-xl font-display text-xl tracking-tight text-navy-950 sm:text-2xl">
        Prefer a plan tailored to your child&apos;s level?
      </p>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        A short diagnostic clarifies gaps, pace, and goals—so revision and classroom work compound instead of
        repeating the same mistakes. There is no obligation to join a batch after the conversation.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button href="/assessment" size="lg">
          Free diagnostic
        </Button>
        <Button href="/courses" variant="secondary" size="lg">
          Browse programmes
        </Button>
        <Button href={waSoft} variant="outline" size="lg" target="_blank" rel="noreferrer">
          WhatsApp a quick question
        </Button>
      </div>
    </div>
  );
}
