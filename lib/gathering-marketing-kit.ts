import kitData from "@/lib/gathering-marketing-kit.json";

export const GATHERING_MARKETING_KIT_MEDIA_BASE =
  "/the-gathering-2027/marketing-kit";

export const GATHERING_WAITLIST_URL = "https://luma.com/iux8af6o";
export const GATHERING_DONATE_URL = "https://www.tbhfdn.org/donate";

export type GatheringMarketingKitPost = {
  account?: string;
  text?: string;
  caption?: string;
  title?: string;
  description?: string;
  chars?: number;
  weighted_chars?: number;
};

export type GatheringMarketingKitDay = {
  day: number;
  label: string;
  theme: string;
  image: string;
  video: string;
  posts: Record<string, GatheringMarketingKitPost>;
};

export const GATHERING_MARKETING_KIT_DAYS =
  kitData as GatheringMarketingKitDay[];

export function gatheringMarketingKitImagePath(filename: string): string {
  const base = filename.replace(/^media\//, "");
  return `${GATHERING_MARKETING_KIT_MEDIA_BASE}/${base}`;
}

export function gatheringMarketingKitVideoPath(filename: string): string {
  const base = filename.replace(/^media\//, "");
  return `${GATHERING_MARKETING_KIT_MEDIA_BASE}/${base}`;
}

/** Theme line is omitted when it would put "RSVP" on the marketing kit page. */
export function gatheringMarketingKitThemeForDisplay(theme: string): string | null {
  if (/rsvp/i.test(theme)) {
    return null;
  }
  return theme;
}