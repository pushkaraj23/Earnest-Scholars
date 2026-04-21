import Image from "next/image";
import { ArrowUpRight, Award } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function BlogArticleAuthorBox() {
  return (
    <aside className="scroll-mt-24" aria-labelledby="article-author-heading" id="article-author">
    <Card className="overflow-hidden ring-1 ring-navy-950/[0.06]">
      <div className="grid gap-0 sm:grid-cols-[minmax(0,260px)_1fr]">
        <div className="relative hidden min-h-[300px] min-w-0 sm:block sm:w-[260px]">
          <Image
            src={siteConfig.drAryaniProfileSrc}
            alt="Dr. Aryani Gangadhara — PhD mathematics educator, Earnest Scholars Math Academy"
            fill
            sizes="260px"
            className="object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy-950/25 via-transparent to-navy-950/20" />
        </div>
        <div className="p-6 sm:p-8">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">
            <Award className="h-4 w-4" aria-hidden />
            Author &amp; academy
          </p>
          <h2 id="article-author-heading" className="mt-3 font-display text-2xl tracking-tight text-navy-950">
            Written for clarity, grounded in practice
          </h2>
          <p className="mt-1 text-sm font-semibold text-navy-950/90">
            Dr. Aryani Gangadhara — PhD (Mathematics), Associate Professor, 22+ years in teaching &amp; research
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {siteConfig.name} publishes structured guidance for Pune families—bridging school syllabi, competitive
            exams, and long-term mathematical maturity. Articles mirror how we teach: precise language, honest
            trade-offs, and routines students can repeat without burnout.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Dr. Aryani leads curriculum standards with peer-reviewed research habits and a concept-first philosophy
            (definitions and intuition before speed). Parent- and student-centred communication means you see what
            improved, what is still fragile, and what to practise next—not generic tips divorced from your child&apos;s
            level.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/dr-aryani" variant="secondary" size="md" className="gap-2">
              Meet Dr. Aryani
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button href="/about" variant="ghost" size="md">
              About the academy
            </Button>
          </div>
        </div>
      </div>
    </Card>
    </aside>
  );
}
