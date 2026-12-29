/** Luma waitlist page when The Gathering is sold out. */
export const GATHERING_REGISTRATION_URL = "https://luma.com/iux8af6o";

/** Primary CTA label for registration / waitlist links on the event page. */
export const GATHERING_WAITLIST_CTA_LABEL = "Join the Waitlist";

/** Shown near the published location on the event page. */
export const GATHERING_LOCATION_DISCLOSURE =
  "The exact location will be disclosed to accepted RSVPs.";

/** Google Form to request a complimentary CES 2027 Standard Pass (Access to Innovation). */
export const GATHERING_CES_PASS_REQUEST_URL =
  "https://forms.gle/rvTYwwdYZd5dRhmT6";

/** Public sponsorship package PDF for The Gathering 2027. */
export const GATHERING_2027_SPONSORSHIP_PDF_PATH =
  "/documents/TBHF_The_Gathering_2027_Sponsorship_Package_Dec2026.pdf";

export const GATHERING_2027_SPONSORSHIP_PDF_FILENAME =
  "TBHF_The_Gathering_2027_Sponsorship_Package_Dec2026.pdf";

export const GATHERING_EVENT = {
  name: "The Gathering",
  slug: "the-gathering-2027",
  dateLabel: "Wednesday, January 6, 2027",
  timeLabel: "8:00 PM PT",
  /** End of the published registration window (8:00 PM – 11:00 PM PST). */
  timeEndLabel: "11:00 PM PT",
  venue: "Las Vegas Arts District",
  city: "Las Vegas",
  cesNote: "During CES week",
  capacity: 100,
  rsvpLabel: "Sold out — join the waitlist",
  soldOut: true,
} as const;

/** Pacific Standard Time (UTC−8) on the event date — Las Vegas uses PST in early January. */
export const GATHERING_EVENT_PACIFIC_OFFSET = "-08:00" as const;

/** Canonical start instant from `dateLabel` + `timeLabel`. */
export const GATHERING_EVENT_START_ISO = `2027-01-06T20:00:00${GATHERING_EVENT_PACIFIC_OFFSET}` as const;

/** Canonical end instant from `dateLabel` + `timeEndLabel`. */
export const GATHERING_EVENT_END_ISO = `2027-01-06T23:00:00${GATHERING_EVENT_PACIFIC_OFFSET}` as const;

/** Site announcement banner hidden from this instant onward (after the event ends). */
export const GATHERING_ANNOUNCEMENT_BANNER_CUTOFF_MS = Date.parse(
  GATHERING_EVENT_END_ISO
);