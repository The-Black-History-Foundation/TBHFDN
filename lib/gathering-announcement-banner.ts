import {
  GATHERING_ANNOUNCEMENT_BANNER_CUTOFF_MS,
  GATHERING_EVENT,
} from "@/lib/the-gathering";

export function isGatheringRoute(pathname: string): boolean {
  const base = `/${GATHERING_EVENT.slug}`;
  return pathname === base || pathname.startsWith(`${base}/`);
}

/** Client-side visibility (compare after mount to avoid hydration mismatch). */
export function isGatheringAnnouncementBannerVisible(
  pathname: string,
  now: Date = new Date()
): boolean {
  if (isGatheringRoute(pathname)) {
    return false;
  }
  return now.getTime() < GATHERING_ANNOUNCEMENT_BANNER_CUTOFF_MS;
}