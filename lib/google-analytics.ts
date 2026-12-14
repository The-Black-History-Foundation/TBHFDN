export const GA4_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ?? "G-RV1HV7XRNV";

export const GOOGLE_ADS_ID =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "AW-17125030701";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Donate CTAs: /donate, in-page donate form anchor, and NCS vehicle donation. */
export function isDonateClickTarget(href: string): boolean {
  if (href.includes("ncsvehicledonations.com")) {
    return true;
  }
  const [path, hash] = href.split("#");
  if (hash === "donate-form") {
    return true;
  }
  const normalized = path.replace(/\/$/, "") || "/";
  return normalized === "/donate";
}

export function trackGtagEvent(
  eventName: string,
  params?: Record<string, string | number | boolean | undefined>
): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag("event", eventName, params);
}

export function trackDonateClick(
  linkUrl: string,
  params?: Record<string, string | number | boolean | undefined>
): void {
  trackGtagEvent("donate_click", { link_url: linkUrl, ...params });
}

export function trackDonationCompleted(
  params?: Record<string, string | number | boolean | undefined>
): void {
  trackGtagEvent("donation_completed", params);
}

/** The Gathering Zeffy RSVP / ticketing thank-you (not a donation conversion). */
export function trackGatheringRsvp(
  params?: Record<string, string | number | boolean | undefined>
): void {
  trackGtagEvent("gathering_rsvp", params);
}