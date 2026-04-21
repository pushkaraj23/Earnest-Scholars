"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { GA4_EVENTS, GA4_PARAMS } from "@/lib/analytics/ga4-events";
import { sendGa4Event } from "@/lib/analytics/send-ga4-event";
import { waHref } from "@/lib/contact-links";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const SUBJECTS = [
  "School maths (Class 6–10)",
  "SSC / HSC boards",
  "Olympiad / PRMO foundation",
  "Scholarship / entrance prep",
  "Engineering maths",
  "Placement aptitude",
  "Not sure — advise me",
] as const;

const CLASSES = [
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11 / FYJC",
  "Class 12 / SYJC",
  "Undergraduate",
  "Working professional",
] as const;

function Label({
  children,
  htmlFor,
  required,
}: {
  children: React.ReactNode;
  htmlFor: string;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="text-xs font-semibold uppercase tracking-[0.18em] text-muted"
    >
      {children}
      {required ? <span className="text-accent-600"> *</span> : null}
    </label>
  );
}

const inputClass = cn(
  "mt-2 w-full rounded-2xl bg-white px-4 py-3.5 text-sm font-semibold text-navy-950",
  "ring-1 ring-navy-950/10 placeholder:text-navy-950/35",
  "outline-none transition focus:ring-4 focus:ring-royal-500/18",
);

export function ContactEnquiryForm({ id = "contact-form" }: { id?: string }) {
  const [sent, setSent] = useState(false);

  const mailto = useMemo(() => {
    const subject = encodeURIComponent("Earnest Scholars — website enquiry");
    const body = encodeURIComponent(
      `Please complete your enquiry on WhatsApp, or paste your details here.\n\n— Sent from ${siteConfig.url}/contact`,
    );
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  }, []);

  return (
    <div
      id={id}
      className="rounded-[2rem] border border-navy-950/10 bg-white p-6 shadow-[var(--shadow-soft)] ring-1 ring-navy-950/[0.04] sm:p-9 lg:p-10"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">Admissions enquiry</p>
      <h2 className="mt-3 font-display text-2xl tracking-tight text-navy-950 sm:text-3xl">Tell us what you need</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Share a few details—we&apos;ll route you to the fastest channel. Submitting opens WhatsApp with your message
        pre-filled (no backend required). You can edit before sending.
      </p>
      <p className="mt-4 rounded-2xl bg-navy-50/80 px-4 py-3 text-xs leading-relaxed text-muted ring-1 ring-navy-950/10">
        <span className="font-semibold text-navy-950">Low-friction path:</span> name, mobile, and one line about your
        goal are enough—we can fill in the rest on a quick call if you prefer.
      </p>

      <form
        className="mt-8 grid gap-5 sm:gap-6"
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          const name = String(fd.get("name") ?? "").trim();
          const role = String(fd.get("role") ?? "").trim();
          const mobile = String(fd.get("mobile") ?? "").trim();
          const grade = String(fd.get("class") ?? "").trim();
          const subject = String(fd.get("subject") ?? "").trim();
          const message = String(fd.get("message") ?? "").trim();

          const text = [
            "Hi Earnest Scholars — new website enquiry.",
            "",
            `Name: ${name}`,
            `Parent / student: ${role}`,
            `Mobile: ${mobile}`,
            `Class: ${grade}`,
            `Subject interest: ${subject}`,
            message ? `Message: ${message}` : "",
            "",
            "Please confirm next steps for assessment / admissions.",
          ]
            .filter(Boolean)
            .join("\n");

          sendGa4Event(GA4_EVENTS.generateLead, {
            [GA4_PARAMS.formId]: "contact_whatsapp_enquiry",
            [GA4_PARAMS.method]: "whatsapp",
            [GA4_PARAMS.placement]: "contact_page",
          });
          window.open(waHref(text), "_blank", "noopener,noreferrer");
          setSent(true);
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="contact-name" required>
              Full name
            </Label>
            <input id="contact-name" name="name" required autoComplete="name" placeholder="Your name" className={inputClass} />
          </div>
          <div>
            <Label htmlFor="contact-mobile" required>
              Mobile number
            </Label>
            <input
              id="contact-mobile"
              name="mobile"
              type="tel"
              required
              inputMode="tel"
              autoComplete="tel"
              placeholder="+91 …"
              pattern="[0-9+\\s\\-]{8,}"
              className={inputClass}
            />
          </div>
        </div>

        <fieldset className="rounded-2xl border border-navy-950/10 bg-navy-50/40 p-4 sm:p-5">
          <legend className="px-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted">You are</legend>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {(
              [
                { value: "Parent", id: "role-parent" },
                { value: "Student", id: "role-student" },
                { value: "Other", id: "role-other" },
              ] as const
            ).map((opt) => (
              <label
                key={opt.value}
                htmlFor={opt.id}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-navy-950 ring-1 ring-navy-950/10 transition has-[:checked]:ring-2 has-[:checked]:ring-royal-500/50"
              >
                <input
                  id={opt.id}
                  type="radio"
                  name="role"
                  value={opt.value}
                  required
                  className="h-4 w-4 accent-royal-600"
                />
                {opt.value}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="contact-class" required>
              Class / stage
            </Label>
            <select
              id="contact-class"
              name="class"
              required
              defaultValue=""
              className={cn(inputClass, "appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat")}
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")` }}
            >
              <option value="" disabled>
                Select…
              </option>
              {CLASSES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label htmlFor="contact-subject" required>
              Subject interest
            </Label>
            <select
              id="contact-subject"
              name="subject"
              required
              defaultValue=""
              className={cn(inputClass, "appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat")}
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")` }}
            >
              <option value="" disabled>
                Select…
              </option>
              {SUBJECTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <Label htmlFor="contact-message">Message</Label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="Goals, exam board, preferred timings, or questions for Dr. Aryani's team…"
            className={cn(inputClass, "resize-y min-h-[140px]")}
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button type="submit" size="lg" className="w-full justify-center sm:w-auto sm:min-w-[200px]">
            Send on WhatsApp
          </Button>
          <p className="text-center text-xs leading-relaxed text-muted sm:text-left">
            Prefer email?{" "}
            <a href={mailto} className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              {siteConfig.email}
            </a>
          </p>
        </div>

        {sent ? (
          <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900 ring-1 ring-emerald-500/15">
            If WhatsApp did not open, check your pop-up blocker—then tap Call or use the email above.
          </p>
        ) : null}

        <p className="text-xs leading-relaxed text-muted">
          By submitting, you consent to being contacted about programmes at {siteConfig.shortName}. Replace this flow
          with Firebase or your CRM when ready.
        </p>
      </form>
    </div>
  );
}
