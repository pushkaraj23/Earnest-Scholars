"use client";

import { useCallback, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { DURATION, EASE_OUT } from "@/lib/motion-presets";

export type PremiumAccordionItem = {
  id: string;
  title: string;
  content: React.ReactNode;
};

type Props = {
  items: PremiumAccordionItem[];
  /** When false, opening one closes others */
  allowMultiple?: boolean;
  /** Initially expanded panel id */
  defaultOpenId?: string | null;
  className?: string;
};

export function PremiumAccordion({
  items,
  allowMultiple = false,
  defaultOpenId = null,
  className,
}: Props) {
  const reduce = useReducedMotion();
  const uid = useId();
  const [open, setOpen] = useState<Set<string>>(() =>
    defaultOpenId ? new Set([defaultOpenId]) : new Set(),
  );

  const toggle = useCallback(
    (id: string) => {
      setOpen((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          if (!allowMultiple) next.clear();
          next.add(id);
        }
        return next;
      });
    },
    [allowMultiple],
  );

  return (
    <div className={cn("space-y-3", className)} role="list">
      {items.map((item) => {
        const isOpen = open.has(item.id);
        const panelId = `${uid}-panel-${item.id}`;
        const btnId = `${uid}-btn-${item.id}`;

        return (
          <div
            key={item.id}
            role="listitem"
            className={cn(
              "overflow-hidden rounded-2xl border border-navy-950/10 bg-navy-50/35 ring-1 ring-navy-950/[0.04] transition-colors",
              isOpen && "border-navy-950/12 bg-white shadow-sm",
            )}
          >
            <button
              id={btnId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(item.id)}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-white/60"
            >
              <span className="font-semibold text-navy-950">{item.title}</span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: reduce ? 0 : DURATION.micro, ease: EASE_OUT }}
                className="text-muted"
                aria-hidden
              >
                <ChevronDown className="h-4 w-4 shrink-0" />
              </motion.span>
            </button>

            {reduce ? (
              isOpen ? (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="px-5 pb-5 text-sm leading-relaxed text-muted"
                >
                  {item.content}
                </div>
              ) : null
            ) : (
              <motion.div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                initial={false}
                animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                transition={{
                  duration: DURATION.panel,
                  ease: EASE_OUT,
                  opacity: { duration: DURATION.micro },
                }}
                style={{ overflow: "hidden" }}
              >
                <div
                  className={cn("px-5 pb-5 text-sm leading-relaxed text-muted", !isOpen && "pointer-events-none")}
                  aria-hidden={!isOpen}
                >
                  {item.content}
                </div>
              </motion.div>
            )}
          </div>
        );
      })}
    </div>
  );
}
