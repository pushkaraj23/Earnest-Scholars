import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

/** Accessible FAQ list — native `<details>` for keyboard + screen reader support */
export function FaqAccordion({
  items,
  className,
}: {
  items: FaqItem[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "divide-y divide-navy-950/10 rounded-[2rem] bg-white ring-1 ring-navy-950/10 shadow-[var(--shadow-soft)]",
        className,
      )}
    >
      {items.map((item) => (
        <details key={item.id} className="group px-6 py-5 sm:px-8 sm:py-6">
          <summary
            className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-display text-lg tracking-tight text-navy-950 outline-none marker:content-none [&::-webkit-details-marker]:hidden focus-visible:rounded-xl focus-visible:ring-4 focus-visible:ring-royal-500/25"
            id={`${item.id}-summary`}
          >
            <span>{item.question}</span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy-950 ring-1 ring-navy-950/10 transition-colors group-open:bg-navy-100">
              <ChevronDown
                className="h-5 w-5 transition-transform duration-300 ease-out group-open:rotate-180"
                aria-hidden
              />
            </span>
          </summary>
          <p
            id={`${item.id}-answer`}
            className="mt-4 max-w-3xl text-sm leading-relaxed text-muted"
          >
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
