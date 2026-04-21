/**
 * GA4 event names & param keys — align with GA4 recommended events where possible.
 * @see https://developers.google.com/analytics/devguides/collection/ga4/reference/events
 */

export const GA4_EVENTS = {
  /** Lead gen — assessment registration, contact enquiry */
  generateLead: "generate_lead",
  /** Outbound / channel clicks */
  clickToCall: "click_to_call",
  clickWhatsapp: "click_whatsapp",
  /** Generic high-value UI actions */
  selectCta: "select_cta",
  /** Content */
  share: "share",
  fileDownload: "file_download",
} as const;

/** Standard param keys for lead attribution (use in BigQuery / explorations). */
export const GA4_PARAMS = {
  formId: "form_id",
  method: "method",
  pagePath: "page_path",
  pageTitle: "page_title",
  ctaId: "cta_id",
  ctaLabel: "cta_label",
  linkType: "link_type",
  linkUrl: "link_url",
  placement: "placement",
  /** blog slug, course slug, etc. */
  contentId: "content_id",
} as const;
