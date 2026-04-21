import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;

/**
 * GA4 — set `NEXT_PUBLIC_GA4_MEASUREMENT_ID` in production.
 * - `beforeInteractive`: lightweight `dataLayer` + `gtag` stub so early clicks still queue.
 * - `lazyOnload`: load gtag.js + `config` after first paint (CWV-friendly).
 */
export function Ga4Script() {
  if (!GA_ID) return null;

  return (
    <>
      <Script id="ga4-stub" strategy="beforeInteractive">
        {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
      <Script id="ga4-config" strategy="lazyOnload">
        {`
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });
`}
      </Script>
    </>
  );
}
