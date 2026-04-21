"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { DURATION, EASE_OUT, SPRING_PANEL } from "@/lib/motion-presets";

export type ModalShellProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  descriptionId?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
};

export function ModalShell({
  open,
  onClose,
  title,
  descriptionId,
  children,
  footer,
  className,
}: ModalShellProps) {
  const reduce = useReducedMotion();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      const root = panelRef.current;
      if (!root) return;
      const focusable = root.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      focusable?.focus();
    }, 50);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          role="presentation"
          className="fixed inset-0 z-[200] flex items-end justify-center p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.12 : DURATION.fast }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-navy-950/50 backdrop-blur-sm"
            aria-label="Close dialog"
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            initial={{ opacity: 0, y: reduce ? 0 : 14, scale: reduce ? 1 : 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : 10, scale: reduce ? 1 : 0.985 }}
            transition={reduce ? { duration: 0.12, ease: EASE_OUT } : SPRING_PANEL}
            className={cn(
              "relative z-10 w-full max-w-lg overflow-hidden rounded-[2rem] bg-white shadow-[var(--shadow-glow)] ring-1 ring-navy-950/10",
              className,
            )}
          >
            <div className="flex items-start justify-between gap-4 border-b border-navy-950/10 px-6 py-5 sm:px-8">
              <h2 id={titleId} className="font-display text-xl tracking-tight text-navy-950">
                {title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-navy-950 ring-1 ring-navy-950/10 transition hover:bg-navy-50"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[min(70vh,32rem)] overflow-y-auto px-6 py-6 sm:px-8">{children}</div>
            {footer ? (
              <div className="border-t border-navy-950/10 bg-navy-50/50 px-6 py-4 sm:px-8">
                {footer}
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
