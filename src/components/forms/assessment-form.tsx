"use client";

import { useCallback, useMemo, useState } from "react";
import { CheckCircle2, Copy, Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { GA4_EVENTS, GA4_PARAMS } from "@/lib/analytics/ga4-events";
import { sendGa4Event } from "@/lib/analytics/send-ga4-event";
import { waHref } from "@/lib/contact-links";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

const inputClass = cn(
  "mt-2 w-full rounded-2xl bg-white px-4 py-3.5 text-sm font-semibold text-navy-950 shadow-sm",
  "ring-1 ring-navy-950/10 outline-none transition placeholder:text-muted/70",
  "focus:ring-4 focus:ring-royal-500/20",
);

const labelClass = "text-xs font-semibold uppercase tracking-[0.18em] text-navy-950/70";

const SUBJECT_OPTIONS = [
  { value: "", label: "Select subject / focus…" },
  { value: "school-8-10", label: "School maths (Classes 8–10)" },
  { value: "school-11-12", label: "School maths (Classes 11–12)" },
  { value: "olympiad", label: "Olympiad preparation" },
  { value: "scholarship-ntse", label: "Scholarship / NTSE / NMMS" },
  { value: "engineering", label: "Engineering mathematics" },
  { value: "diploma", label: "Diploma mathematics" },
  { value: "mba-mca", label: "MBA / MCA quantitative modules" },
  { value: "aptitude", label: "Aptitude / placement preparation" },
  { value: "other", label: "Other / not sure yet" },
] as const;

const CLASS_OPTIONS = [
  { value: "", label: "Select class / level…" },
  { value: "8", label: "Class 8" },
  { value: "9", label: "Class 9" },
  { value: "10", label: "Class 10" },
  { value: "11", label: "Class 11" },
  { value: "12", label: "Class 12" },
  { value: "diploma", label: "Diploma" },
  { value: "ug-engg", label: "UG Engineering" },
  { value: "mba-mca", label: "MBA / MCA" },
  { value: "working", label: "Working professional" },
  { value: "other", label: "Other" },
] as const;

type ContactPref = "whatsapp" | "call" | "email";

type FieldErrors = Partial<
  Record<"studentName" | "parentName" | "mobile" | "classLevel" | "subject" | "area" | "replyEmail" | "message", string>
>;

function labelForSubject(value: string) {
  return SUBJECT_OPTIONS.find((o) => o.value === value)?.label ?? value;
}

function labelForClass(value: string) {
  return CLASS_OPTIONS.find((o) => o.value === value)?.label ?? value;
}

function validate(params: {
  studentName: string;
  parentName: string;
  mobile: string;
  classLevel: string;
  subject: string;
  area: string;
  message: string;
  preferredContact: ContactPref;
  replyEmail: string;
}): FieldErrors {
  const e: FieldErrors = {};
  if (params.studentName.trim().length < 2) e.studentName = "Please enter the student’s full name.";
  if (params.parentName.trim().length < 2) e.parentName = "Please enter a parent / guardian name.";
  const digits = params.mobile.replace(/\D/g, "");
  if (digits.length < 10) e.mobile = "Enter a valid 10-digit mobile number.";
  else if (!/^[6-9]\d{9}$/.test(digits)) e.mobile = "Enter a valid Indian mobile number.";
  if (!params.classLevel) e.classLevel = "Please select class / level.";
  if (!params.subject) e.subject = "Please select a subject focus.";
  if (params.area.trim().length < 2) e.area = "Please enter area or locality (e.g. Ravet).";
  if (params.preferredContact === "email") {
    const em = params.replyEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) e.replyEmail = "Enter a valid email for replies.";
  }
  if (params.message.length > 2000) e.message = "Message is too long (max 2000 characters).";
  return e;
}

function buildSummary(values: {
  studentName: string;
  parentName: string;
  mobile: string;
  classLevel: string;
  subject: string;
  area: string;
  message: string;
  preferredContact: ContactPref;
  replyEmail: string;
}) {
  const lines = [
    "— Earnest Scholars — free maths diagnostic request —",
    `Student: ${values.studentName.trim()}`,
    `Parent/Guardian: ${values.parentName.trim()}`,
    `Mobile: ${values.mobile.trim()}`,
    `Class/Level: ${labelForClass(values.classLevel)}`,
    `Subject focus: ${labelForSubject(values.subject)}`,
    `Area: ${values.area.trim()}`,
    `Preferred contact: ${values.preferredContact}`,
  ];
  if (values.replyEmail.trim()) lines.push(`Reply email: ${values.replyEmail.trim()}`);
  if (values.message.trim()) lines.push(`Message: ${values.message.trim()}`);
  lines.push("", "Please confirm the next available assessment slot. Thank you.");
  return lines.join("\n");
}

export function AssessmentForm() {
  const [studentName, setStudentName] = useState("");
  const [parentName, setParentName] = useState("");
  const [mobile, setMobile] = useState("");
  const [classLevel, setClassLevel] = useState("");
  const [subject, setSubject] = useState("");
  const [area, setArea] = useState("");
  const [message, setMessage] = useState("");
  const [preferredContact, setPreferredContact] = useState<ContactPref>("whatsapp");
  const [replyEmail, setReplyEmail] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [summary, setSummary] = useState("");

  const waLink = useMemo(() => waHref(summary ? `${summary}` : ""), [summary]);

  const runValidate = useCallback(() => {
    const next = validate({
      studentName,
      parentName,
      mobile,
      classLevel,
      subject,
      area,
      message,
      preferredContact,
      replyEmail,
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  }, [studentName, parentName, mobile, classLevel, subject, area, message, preferredContact, replyEmail]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!runValidate()) return;
    const text = buildSummary({
      studentName,
      parentName,
      mobile,
      classLevel,
      subject,
      area,
      message,
      preferredContact,
      replyEmail,
    });
    setSummary(text);
    setSubmitted(true);
    sendGa4Event(GA4_EVENTS.generateLead, {
      [GA4_PARAMS.formId]: "assessment_registration",
      [GA4_PARAMS.method]: preferredContact,
      subject_focus: subject,
      class_level: classLevel,
    });
    if (preferredContact === "whatsapp") {
      window.open(waHref(text), "_blank", "noopener,noreferrer");
    }
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      /* ignore */
    }
  };

  return (
    <section id="assessment-form" className={cn("scroll-mt-24 bg-white", SECTION_Y)}>
      <Container className="max-w-3xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">Reserve a slot</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-navy-950 sm:text-4xl">
            Request your free diagnostic (no payment today)
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Fields marked <span className="font-semibold text-accent-600">*</span> are required. We use this information
            only to coordinate your diagnostic—not for spam. Submitting with WhatsApp selected opens chat with your
            answers pre-filled so you can edit before sending.
          </p>
        </div>

        <Card className="relative mt-12 overflow-hidden border-navy-950/10 p-1 shadow-[var(--shadow-soft)] ring-1 ring-navy-950/[0.06] sm:p-1.5">
          <div className="absolute inset-0 bg-gradient-to-br from-royal-500/10 via-transparent to-accent-500/10" aria-hidden />
          <div className="relative rounded-[1.35rem] bg-white p-6 sm:p-10">
            {!submitted ? (
              <form className="grid gap-6" onSubmit={handleSubmit} noValidate>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block" htmlFor="af-student">
                      <span className={labelClass}>
                        Student name <span className="text-accent-600">*</span>
                      </span>
                      <input
                        id="af-student"
                        name="studentName"
                        autoComplete="name"
                        value={studentName}
                        onChange={(ev) => setStudentName(ev.target.value)}
                        className={cn(inputClass, errors.studentName && "ring-2 ring-accent-500/50")}
                        aria-invalid={Boolean(errors.studentName)}
                        aria-describedby={errors.studentName ? "af-err-student" : undefined}
                      />
                      {errors.studentName ? (
                        <p id="af-err-student" className="mt-2 text-xs font-semibold text-accent-600">
                          {errors.studentName}
                        </p>
                      ) : null}
                    </label>
                  </div>
                  <div>
                    <label className="block" htmlFor="af-parent">
                      <span className={labelClass}>
                        Parent / guardian name <span className="text-accent-600">*</span>
                      </span>
                      <input
                        id="af-parent"
                        name="parentName"
                        autoComplete="name"
                        value={parentName}
                        onChange={(ev) => setParentName(ev.target.value)}
                        className={cn(inputClass, errors.parentName && "ring-2 ring-accent-500/50")}
                        aria-invalid={Boolean(errors.parentName)}
                        aria-describedby={errors.parentName ? "af-err-parent" : undefined}
                      />
                      {errors.parentName ? (
                        <p id="af-err-parent" className="mt-2 text-xs font-semibold text-accent-600">
                          {errors.parentName}
                        </p>
                      ) : null}
                    </label>
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block" htmlFor="af-mobile">
                      <span className={labelClass}>
                        Mobile number <span className="text-accent-600">*</span>
                      </span>
                      <input
                        id="af-mobile"
                        name="mobile"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        placeholder="10-digit mobile"
                        value={mobile}
                        onChange={(ev) => setMobile(ev.target.value)}
                        className={cn(inputClass, errors.mobile && "ring-2 ring-accent-500/50")}
                        aria-invalid={Boolean(errors.mobile)}
                        aria-describedby={errors.mobile ? "af-err-mobile" : undefined}
                      />
                      {errors.mobile ? (
                        <p id="af-err-mobile" className="mt-2 text-xs font-semibold text-accent-600">
                          {errors.mobile}
                        </p>
                      ) : null}
                    </label>
                  </div>
                  <div>
                    <label className="block" htmlFor="af-class">
                      <span className={labelClass}>
                        Class / level <span className="text-accent-600">*</span>
                      </span>
                      <select
                        id="af-class"
                        name="classLevel"
                        value={classLevel}
                        onChange={(ev) => setClassLevel(ev.target.value)}
                        className={cn(inputClass, errors.classLevel && "ring-2 ring-accent-500/50")}
                        aria-invalid={Boolean(errors.classLevel)}
                        aria-describedby={errors.classLevel ? "af-err-class" : undefined}
                      >
                        {CLASS_OPTIONS.map((o) => (
                          <option key={o.value || "empty"} value={o.value} disabled={o.value === ""}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                      {errors.classLevel ? (
                        <p id="af-err-class" className="mt-2 text-xs font-semibold text-accent-600">
                          {errors.classLevel}
                        </p>
                      ) : null}
                    </label>
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block" htmlFor="af-subject">
                      <span className={labelClass}>
                        Subject / programme interest <span className="text-accent-600">*</span>
                      </span>
                      <select
                        id="af-subject"
                        name="subject"
                        value={subject}
                        onChange={(ev) => setSubject(ev.target.value)}
                        className={cn(inputClass, errors.subject && "ring-2 ring-accent-500/50")}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? "af-err-subject" : undefined}
                      >
                        {SUBJECT_OPTIONS.map((o) => (
                          <option key={o.value || "empty"} value={o.value} disabled={o.value === ""}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                      {errors.subject ? (
                        <p id="af-err-subject" className="mt-2 text-xs font-semibold text-accent-600">
                          {errors.subject}
                        </p>
                      ) : null}
                    </label>
                  </div>
                  <div>
                    <label className="block" htmlFor="af-area">
                      <span className={labelClass}>
                        Area / location <span className="text-accent-600">*</span>
                      </span>
                      <input
                        id="af-area"
                        name="area"
                        autoComplete="address-line2"
                        placeholder="e.g. Ravet, Nigdi, Wakad…"
                        value={area}
                        onChange={(ev) => setArea(ev.target.value)}
                        className={cn(inputClass, errors.area && "ring-2 ring-accent-500/50")}
                        aria-invalid={Boolean(errors.area)}
                        aria-describedby={errors.area ? "af-err-area" : undefined}
                      />
                      {errors.area ? (
                        <p id="af-err-area" className="mt-2 text-xs font-semibold text-accent-600">
                          {errors.area}
                        </p>
                      ) : null}
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block" htmlFor="af-message">
                    <span className={labelClass}>Message (optional)</span>
                    <textarea
                      id="af-message"
                      name="message"
                      rows={4}
                      placeholder="Goals, school board, competition plans, preferred days…"
                      value={message}
                      onChange={(ev) => setMessage(ev.target.value)}
                      className={cn(inputClass, "min-h-[7.5rem] resize-y", errors.message && "ring-2 ring-accent-500/50")}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "af-err-message" : undefined}
                    />
                    {errors.message ? (
                      <p id="af-err-message" className="mt-2 text-xs font-semibold text-accent-600">
                        {errors.message}
                      </p>
                    ) : null}
                  </label>
                </div>

                <fieldset>
                  <legend className={cn(labelClass, "mb-3 block")}>
                    Preferred contact method <span className="text-accent-600">*</span>
                  </legend>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {(
                      [
                        { id: "whatsapp" as const, label: "WhatsApp", icon: MessageCircle },
                        { id: "call" as const, label: "Phone call", icon: Phone },
                        { id: "email" as const, label: "Email", icon: Mail },
                      ] as const
                    ).map((opt) => (
                      <label
                        key={opt.id}
                        className={cn(
                          "flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3.5 transition",
                          preferredContact === opt.id
                            ? "border-royal-500/60 bg-royal-500/8 ring-2 ring-royal-500/25"
                            : "border-navy-950/10 bg-navy-50/40 hover:border-navy-950/20",
                        )}
                      >
                        <input
                          type="radio"
                          name="preferredContact"
                          value={opt.id}
                          checked={preferredContact === opt.id}
                          onChange={() => setPreferredContact(opt.id)}
                          className="h-4 w-4 accent-royal-600"
                        />
                        <opt.icon className="h-5 w-5 text-royal-700" aria-hidden />
                        <span className="text-sm font-semibold text-navy-950">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                {preferredContact === "email" ? (
                  <div>
                    <label className="block" htmlFor="af-email">
                      <span className={labelClass}>
                        Email for replies <span className="text-accent-600">*</span>
                      </span>
                      <input
                        id="af-email"
                        name="replyEmail"
                        type="email"
                        autoComplete="email"
                        value={replyEmail}
                        onChange={(ev) => setReplyEmail(ev.target.value)}
                        className={cn(inputClass, errors.replyEmail && "ring-2 ring-accent-500/50")}
                        aria-invalid={Boolean(errors.replyEmail)}
                        aria-describedby={errors.replyEmail ? "af-err-email" : undefined}
                      />
                      {errors.replyEmail ? (
                        <p id="af-err-email" className="mt-2 text-xs font-semibold text-accent-600">
                          {errors.replyEmail}
                        </p>
                      ) : null}
                    </label>
                  </div>
                ) : null}

                <div className="rounded-2xl bg-navy-50/80 px-4 py-3 text-xs leading-relaxed text-muted ring-1 ring-navy-950/10">
                  By submitting, you agree to be contacted about assessment scheduling. For WhatsApp preference, we
                  open a chat with your details pre-filled—you can edit before sending.
                </div>

                <Button type="submit" variant="accent" size="lg" className="w-full justify-center sm:w-auto sm:min-w-[16rem]">
                  Submit request
                </Button>
              </form>
            ) : (
              <div className="text-center">
                <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" aria-hidden />
                <h3 className="mt-4 font-display text-2xl tracking-tight text-navy-950">Registration captured</h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                  {preferredContact === "whatsapp"
                    ? "We opened WhatsApp with your message—tap send to complete the request. If the window was blocked, use the buttons below."
                    : preferredContact === "call"
                      ? "Thank you. Our team will call you on the number provided—typically during office hours."
                      : "Thank you. Our team will reply on email with next steps."}
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  {preferredContact === "whatsapp" ? (
                    <Button href={waLink} target="_blank" rel="noreferrer" variant="accent" size="lg" className="justify-center gap-2">
                      <MessageCircle className="h-5 w-5" aria-hidden />
                      Open WhatsApp again
                    </Button>
                  ) : null}
                  <Button type="button" variant="outline" size="lg" className="justify-center gap-2" onClick={() => void copySummary()}>
                    <Copy className="h-5 w-5" aria-hidden />
                    Copy details
                  </Button>
                  <Button type="button" variant="secondary" size="lg" className="justify-center" onClick={() => setSubmitted(false)}>
                    Edit form
                  </Button>
                </div>
                <pre className="mt-8 max-h-48 overflow-auto rounded-2xl bg-navy-950 p-4 text-left text-xs leading-relaxed text-white/85">
                  {summary}
                </pre>
              </div>
            )}
          </div>
        </Card>
      </Container>
    </section>
  );
}
