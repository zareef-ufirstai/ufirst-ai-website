/**
 * Sends a GA4 event through the gtag function that AnalyticsConsent sets up.
 * If the visitor has not accepted analytics, gtag does not exist and nothing is sent.
 */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", event, params);
}
