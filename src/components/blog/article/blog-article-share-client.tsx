"use client";

import { useCallback, useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { GA4_EVENTS, GA4_PARAMS } from "@/lib/analytics/ga4-events";
import { sendGa4Event } from "@/lib/analytics/send-ga4-event";
import { waHref } from "@/lib/contact-links";

type Props = {
  canonicalUrl: string;
  title: string;
  slug?: string;
  className?: string;
  layout?: "bar" | "rail";
};

export function BlogArticleShareClient({ canonicalUrl, title, slug, className, layout = "bar" }: Props) {
  const [copied, setCopied] = useState(false);

  const onCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopied(true);
      sendGa4Event(GA4_EVENTS.share, {
        method: "copy_link",
        [GA4_PARAMS.linkUrl]: canonicalUrl,
        ...(slug ? { [GA4_PARAMS.contentId]: slug } : {}),
      });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [canonicalUrl, slug]);

  const onShare = useCallback(async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url: canonicalUrl });
        sendGa4Event(GA4_EVENTS.share, {
          method: "web_share",
          [GA4_PARAMS.linkUrl]: canonicalUrl,
          ...(slug ? { [GA4_PARAMS.contentId]: slug } : {}),
        });
      } catch {
        /* user cancelled */
      }
    } else {
      void onCopy();
    }
  }, [canonicalUrl, title, onCopy, slug]);

  const waShare = waHref(`Hi — I read "${title}" on your site: ${canonicalUrl}`);

  const btn =
    "inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-navy-950 ring-1 ring-navy-950/10 shadow-sm transition hover:bg-white hover:ring-royal-500/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/25";

  if (layout === "rail") {
    return (
      <div className={cn("flex flex-row flex-wrap items-center justify-end gap-2", className)}>
        <span className="sr-only">Share this article</span>
        <button type="button" className={btn} onClick={onShare} aria-label="Share article">
          <Share2 className="h-4 w-4" aria-hidden />
        </button>
        <button type="button" className={btn} onClick={onCopy} aria-label="Copy article link">
          {copied ? <Check className="h-4 w-4 text-royal-600" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />}
        </button>
        <a
          href={waShare}
          target="_blank"
          rel="noopener noreferrer"
          className={btn}
          aria-label="Share on WhatsApp"
          onClick={() =>
            sendGa4Event(GA4_EVENTS.share, {
              method: "whatsapp_prefill",
              [GA4_PARAMS.linkUrl]: waShare,
              ...(slug ? { [GA4_PARAMS.contentId]: slug } : {}),
            })
          }
        >
          <span className="text-[11px] font-bold leading-none">WA</span>
        </a>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Share</span>
      <button
        type="button"
        onClick={onShare}
        className="inline-flex items-center gap-2 rounded-full bg-navy-950/5 px-3 py-1.5 text-xs font-semibold text-navy-950 ring-1 ring-navy-950/10 transition hover:ring-royal-500/35"
      >
        <Share2 className="h-3.5 w-3.5" aria-hidden />
        Share
      </button>
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex items-center gap-2 rounded-full bg-navy-950/5 px-3 py-1.5 text-xs font-semibold text-navy-950 ring-1 ring-navy-950/10 transition hover:ring-royal-500/35"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-royal-600" aria-hidden />
            Copied
          </>
        ) : (
          <>
            <Link2 className="h-3.5 w-3.5" aria-hidden />
            Copy link
          </>
        )}
      </button>
      <a
        href={waShare}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-navy-950/5 px-3 py-1.5 text-xs font-semibold text-navy-950 ring-1 ring-navy-950/10 transition hover:ring-royal-500/35"
        onClick={() =>
          sendGa4Event(GA4_EVENTS.share, {
            method: "whatsapp_prefill",
            [GA4_PARAMS.linkUrl]: waShare,
            ...(slug ? { [GA4_PARAMS.contentId]: slug } : {}),
          })
        }
      >
        WhatsApp
      </a>
    </div>
  );
}
