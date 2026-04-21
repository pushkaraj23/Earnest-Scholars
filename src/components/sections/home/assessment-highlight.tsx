"use client";

import { useRouter } from "next/navigation";
import { ClipboardCheck, LineChart, Sparkles, Target } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION, VIEWPORT_ONCE } from "@/lib/motion-presets";

const steps = [
  { title: "Assess", desc: "Structured diagnostic", icon: ClipboardCheck },
  { title: "Analyze", desc: "Strengths & gaps map", icon: Target },
  { title: "Personalize", desc: "Right programme fit", icon: Sparkles },
  { title: "Improve", desc: "Weekly progress rhythm", icon: LineChart },
] as const;

export function AssessmentHighlightSection() {
  const router = useRouter();

  return (
    <section className={cn("relative overflow-hidden", SECTION_Y)}>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-royal-900" aria-hidden />
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-accent-600/25 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-royal-500/20 blur-3xl" aria-hidden />

      <Container className="relative text-white">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
            Lead generation
          </p>
          <h2 className="mt-4 font-display text-3xl tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            Start with a free maths assessment—know the level before admission
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/78 sm:text-lg">
            A calm, premium diagnostic that helps parents decide with clarity. No pressure—just
            honest guidance and the right next step.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, idx) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: DURATION.section, delay: idx * 0.06, ease: EASE_OUT }}
              className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur-md"
            >
              <s.icon className="h-6 w-6 text-white" aria-hidden />
              <p className="mt-4 font-display text-lg tracking-tight">{s.title}</p>
              <p className="mt-1 text-sm text-white/70">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 grid gap-8 rounded-[2rem] bg-white/10 p-6 ring-1 ring-white/15 backdrop-blur-md lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-5">
            <h3 className="font-display text-xl tracking-tight">Quick enquiry</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Share basics—our team can follow up. For the full diagnostic booking, continue to the
              dedicated assessment page.
            </p>
            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                router.push("/assessment");
              }}
            >
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                  Parent name
                </label>
                <input
                  name="parent"
                  placeholder="Full name"
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white placeholder:text-white/40 outline-none ring-offset-navy-950 transition focus:ring-4 focus:ring-white/20"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                  Phone
                </label>
                <input
                  name="phone"
                  type="tel"
                  placeholder="+91 …"
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white placeholder:text-white/40 outline-none transition focus:ring-4 focus:ring-white/20"
                />
              </div>
              <Button type="submit" variant="accent" size="lg" className="w-full justify-center">
                Continue to book assessment
              </Button>
            </form>
          </div>
          <div className="flex flex-col justify-center lg:col-span-7 lg:pl-8">
            <div className="rounded-2xl border border-white/15 bg-navy-950/40 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/55">
                Why it converts
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/85">
                <li>— Parents understand what they are buying: clarity, not promises.</li>
                <li>— Reduces mismatched admissions and builds long-term trust.</li>
                <li>— Strong local SEO hook: “free assessment” + Ravet/Pune intent.</li>
              </ul>
              <Button
                href="/assessment"
                variant="secondary"
                size="lg"
                className="mt-8 w-full justify-center bg-white text-navy-950 hover:bg-white/95 sm:w-auto"
              >
                Open full assessment form
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
