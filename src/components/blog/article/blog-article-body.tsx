import Link from "next/link";
import Image from "next/image";
import { ArticleProse } from "@/components/blog/article/article-prose";
import {
  ArticleCallout,
  ArticleHighlight,
  ArticlePullQuote,
  ArticleTable,
  MidArticleCta,
} from "@/components/blog/article/article-blocks";
import { blogCategoryLabels, type BlogPostMeta } from "@/lib/blog-placeholder";

function lensLine(post: BlogPostMeta): string {
  const c = post.category;
  if (c === "board-exams") return "exam-day execution and revision sequencing";
  if (c === "olympiad") return "non-routine problem stamina and review loops";
  if (c === "scholarship") return "accuracy-first pacing under scholarship-style pressure";
  if (c === "aptitude") return "reliable quantitative reasoning for hiring-style tests";
  if (c === "parent-guidance") return "calm coaching habits at home without taking over";
  return "foundational habits that compound across terms";
}

export function BlogArticleBody({ post }: { post: BlogPostMeta }) {
  const topic = blogCategoryLabels[post.category];

  return (
    <ArticleProse>
      <p>
        If you only remember one idea from this piece, let it be this:{" "}
        <mark>progress in mathematics is mostly the quality of repeated decisions</mark>—which problems you attempt,
        how you review mistakes, and how honestly you separate “almost understood” from “exam-ready.”
      </p>
      <p>
        This article is written for families in and around Pune who want {lensLine(post)}. It aligns with how we
        structure programmes at{" "}
        <Link href="/about">Earnest Scholars Math Academy</Link>—with emphasis on fundamentals, measurable routines,
        and respectful pacing.
      </p>

      <ArticleHighlight>
        Your headline goal ({topic.toLowerCase()}) is easier when weekly work is predictable, legible, and slightly
        harder than comfortable—but never chaotic.
      </ArticleHighlight>

      <h2 id="framework">A simple framework you can use this week</h2>
      <p>
        Most students don&apos;t lack effort; they lack a repeatable weekly architecture. Use three buckets:{" "}
        <strong>consolidate</strong> (fix older gaps), <strong>extend</strong> (new ideas), and{" "}
        <strong>simulate</strong> (timed integrity). If one bucket disappears for weeks, performance becomes brittle.
      </p>
      <ul>
        <li>
          <strong>Consolidate:</strong> pick two older topics with recurring errors; do short, focused sets until error
          rate drops—not until boredom arrives.
        </li>
        <li>
          <strong>Extend:</strong> follow the classroom sequence, but insist on written justification for steps you
          usually “feel.”
        </li>
        <li>
          <strong>Simulate:</strong> one timed attempt weekly, with review the same day while memory is fresh.
        </li>
      </ul>
      <figure className="mt-7 overflow-hidden rounded-2xl border border-navy-950/10 bg-white shadow-[var(--shadow-soft)]">
        <Image
          src="/images/blog/study-framework.svg"
          alt="Three-bucket weekly study framework: consolidate, extend, and simulate."
          width={1200}
          height={675}
          className="h-auto w-full object-cover"
        />
        <figcaption className="border-t border-navy-950/10 px-4 py-3 text-xs text-muted sm:px-5">
          A practical weekly blueprint from this section: rotate consolidate, extend, and simulate work every week.
        </figcaption>
      </figure>

      <ArticleCallout title="Coach’s note">
        When parents supervise at home, optimise for <em>honest attempts</em> and <em>clean corrections</em>, not
        perfect scores on the first pass. First-pass perfection often hides shallow recognition.
      </ArticleCallout>

      <h3 id="mistakes">What to do with mistakes (so they actually disappear)</h3>
      <p>
        Mistakes should become categories. If a student only re-reads solutions, they rehearse recognition—not
        retrieval. Instead, tag errors: arithmetic slip, concept confusion, misread question, incomplete reasoning. The
        tag determines the fix.
      </p>

      <ArticleTable
        caption="Example: lightweight error log (15 minutes on Sunday)"
        headers={["Tag", "Example fix", "Time box"]}
        rows={[
          ["Misread", "Rewrite question in own words before solving", "10 min × 3"],
          ["Concept gap", "One micro-lesson + 5 targeted problems", "25 min"],
          ["Speed collapse", "Shorter timed bursts; protect accuracy first", "20 min"],
        ]}
      />
      <figure className="mt-7 overflow-hidden rounded-2xl border border-navy-950/10 bg-white shadow-[var(--shadow-soft)]">
        <Image
          src="/images/blog/mistake-review-log.svg"
          alt="Simple mistake log showing error tags, corrective action, and time box."
          width={1200}
          height={675}
          className="h-auto w-full object-cover"
        />
        <figcaption className="border-t border-navy-950/10 px-4 py-3 text-xs text-muted sm:px-5">
          Error review works best when each tag maps to a specific fix and a short, repeatable time window.
        </figcaption>
      </figure>

      <ArticlePullQuote cite="Earnest Scholars teaching principle">
        Mastery is not “seeing a solution once.” Mastery is being able to explain it under mild time pressure—without
        hints.
      </ArticlePullQuote>

      <h2 id="pace">Pace, sleep, and the myth of “more hours”</h2>
      <p>
        Volume without feedback quality produces busywork. If sleep drops, working memory drops—especially for
        algebra manipulation and multi-step geometry. Protect sleep like it is part of the syllabus (because it is).
      </p>
      <figure className="mt-7 overflow-hidden rounded-2xl border border-navy-950/10 bg-white shadow-[var(--shadow-soft)]">
        <Image
          src="/images/blog/pace-and-sleep.svg"
          alt="Comparison between balanced study rhythm and overloaded schedule with poor sleep."
          width={1200}
          height={675}
          className="h-auto w-full object-cover"
        />
        <figcaption className="border-t border-navy-950/10 px-4 py-3 text-xs text-muted sm:px-5">
          Balanced pacing with sleep retention beats marathon study bursts that collapse under exam pressure.
        </figcaption>
      </figure>
      <p>
        If you want a structured pathway beyond self-study, our{" "}
        <Link href="/courses">course tracks</Link> are designed to interleave consolidation with extension—so students
        don&apos;t plateau after the first term of enthusiasm.
      </p>

      <MidArticleCta />

      <h2 id="parents">For parents: supportive without becoming the “second teacher”</h2>
      <p>
        The most helpful parent stance is curiosity: “What strategy did you try first?” rather than “Do it like this.”
        The second stance is boundaries: consistent timing, phone away, and a clear stop time so maths doesn&apos;t
        swallow the evening.
      </p>

      <ArticleCallout title="When to escalate" variant="accent">
        If anxiety spikes, scores swing wildly week-to-week, or classroom marks diverge from home practice, it&apos;s
        worth a conversation. A diagnostic conversation is not “labelling ability”—it&apos;s clarifying what to fix
        first. You can start with our <Link href="/assessment">free assessment</Link> or reach us via{" "}
        <Link href="/contact">contact</Link>.
      </ArticleCallout>

      <h3 id="integrity">Academic integrity and competitive exams</h3>
      <p>
        Shortcuts that only work on a narrow problem set create fragile confidence. We prefer methods that still work
        when the question is slightly unfamiliar—because that is what exams increasingly reward.
      </p>
      <p>
        For a deeper view of how we think about teaching leadership and standards, see{" "}
        <Link href="/dr-aryani">Dr. Aryani&apos;s profile</Link>—and treat these articles as companions to structured
        classroom work, not replacements.
      </p>

    </ArticleProse>
  );
}
