import { cn } from "@/lib/utils";

/**
 * Editorial measure + typographic rhythm (no @tailwindcss/typography dependency).
 */
export function ArticleProse({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "article-prose text-[1.0625rem] leading-[1.75] text-navy-900/90 sm:text-[1.075rem] sm:leading-[1.78]",
        "[&>p+p]:mt-6",
        "[&_a]:font-semibold [&_a]:text-royal-700 [&_a]:underline [&_a]:decoration-royal-500/35 [&_a]:underline-offset-[0.2em] [&_a]:transition hover:[&_a]:decoration-royal-600/70",
        "[&_strong]:font-semibold [&_strong]:text-navy-950",
        "[&_mark]:rounded-sm [&_mark]:bg-royal-200/55 [&_mark]:px-1 [&_mark]:text-navy-950",
        "[&_h2]:mt-14 [&_h2]:scroll-mt-28 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-normal [&_h2]:tracking-tight [&_h2]:text-navy-950 sm:[&_h2]:text-[1.75rem]",
        "[&_h2+*]:mt-5",
        "[&_h3]:mt-10 [&_h3]:scroll-mt-28 [&_h3]:font-display [&_h3]:text-xl [&_h3]:tracking-tight [&_h3]:text-navy-950",
        "[&_h3+*]:mt-4",
        "[&_ul]:mt-4 [&_ul]:space-y-2.5 [&_ul]:pl-0",
        "[&_ul>li]:relative [&_ul>li]:pl-6 [&_ul>li]:text-navy-900/85",
        "[&_ul>li]:before:absolute [&_ul>li]:before:left-0 [&_ul>li]:before:top-[0.55em] [&_ul>li]:before:h-1.5 [&_ul>li]:before:w-1.5 [&_ul>li]:before:rounded-full [&_ul>li]:before:bg-royal-500/80",
        "[&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:space-y-2.5 [&_ol]:pl-6 [&_ol]:text-navy-900/85",
        className,
      )}
    >
      {children}
    </div>
  );
}
