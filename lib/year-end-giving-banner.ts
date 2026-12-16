/** Hidden from this instant onward (Pacific Standard Time, UTC−8). */
export const YEAR_END_GIVING_BANNER_CUTOFF_MS = Date.parse(
  "2027-01-01T00:00:00-08:00"
);

export function isYearEndGivingBannerVisible(
  now: Date = new Date()
): boolean {
  return now.getTime() < YEAR_END_GIVING_BANNER_CUTOFF_MS;
}