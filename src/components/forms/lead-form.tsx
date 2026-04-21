"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
};

function Field({ label, name, type = "text", required, placeholder }: FieldProps) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
        {label}
        {required ? <span className="text-accent-600"> *</span> : null}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className={cn(
          "mt-2 w-full rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-navy-950",
          "ring-1 ring-navy-950/10 placeholder:text-navy-950/35",
          "outline-none transition focus:ring-4 focus:ring-royal-500/18",
        )}
      />
    </label>
  );
}

export function LeadForm({
  heading,
  submitLabel,
  finePrint,
}: {
  heading?: string;
  submitLabel?: string;
  finePrint?: string;
}) {
  const [sent, setSent] = useState(false);

  return (
    <div className="rounded-[2rem] bg-white p-8 ring-1 ring-navy-950/10 shadow-[var(--shadow-soft)] sm:p-10">
      {heading ? (
        <h2 className="font-display text-2xl tracking-tight text-navy-950">{heading}</h2>
      ) : null}
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Wire this form to Firebase later. For now it demonstrates premium UI + validation-ready fields.
      </p>

      <form
        className="mt-8 grid gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Student name" name="studentName" required placeholder="Full name" />
          <Field label="Class / grade" name="grade" required placeholder="e.g., Class 10" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Parent name" name="parentName" required />
          <Field label="Phone" name="phone" type="tel" required placeholder="+91 …" />
        </div>
        <Field label="Area / city" name="area" placeholder="Ravet / Pune" />
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            Message
          </span>
          <textarea
            name="message"
            rows={4}
            placeholder="Goals, exam targets, preferred timings…"
            className={cn(
              "mt-2 w-full resize-none rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-navy-950",
              "ring-1 ring-navy-950/10 placeholder:text-navy-950/35",
              "outline-none transition focus:ring-4 focus:ring-royal-500/18",
            )}
          />
        </label>

        <Button type="submit" size="lg" className="justify-center">
          {submitLabel ?? "Submit enquiry"}
        </Button>

        {finePrint ? <p className="text-xs leading-relaxed text-muted">{finePrint}</p> : null}

        {sent ? (
          <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900 ring-1 ring-emerald-500/15">
            Thanks — your enquiry UI is ready. Connect Firebase to persist submissions.
          </p>
        ) : null}
      </form>
    </div>
  );
}
