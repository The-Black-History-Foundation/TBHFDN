/** Luma waitlist page when The Gathering is sold out. */
export const GATHERING_REGISTRATION_URL = "https://luma.com/iux8af6o";

/** Primary CTA label for registration / waitlist links on the event page. */
export const GATHERING_WAITLIST_CTA_LABEL = "Join the Waitlist";

/** Google Form to request a complimentary CES 2027 Standard Pass (Access to Innovation). */
export const GATHERING_CES_PASS_REQUEST_URL =
  "https://forms.gle/rvTYwwdYZd5dRhmT6";

/** Public sponsorship package PDF for The Gathering 2027. */
export const GATHERING_2027_SPONSORSHIP_PDF_PATH =
  "/documents/The Gathering 2027 Sponsorship Package.pdf";

export const GATHERING_2027_SPONSORSHIP_PDF_FILENAME =
  "The Gathering 2027 Sponsorship Package.pdf";

export const GATHERING_DONATE_URL = "https://www.tbhfdn.org/donate";

export const GATHERING_WIKI_URL = "https://wiki.tbhfdn.org";

/** Sponsor logo artwork due date for event materials (also stated in the sponsorship package). */
export const GATHERING_SPONSOR_LOGO_DEADLINE_LABEL = "Sunday, January 3, 2027";

export const GATHERING_SPONSOR_CONTACT = {
  name: "Michael C. Evans",
  title: "Member of the Board of Directors and Secretary",
  email: "michael@tbhfdn.org",
  bookingUrl: "https://meetings-na2.hubspot.com/mevans",
} as const;

export const GATHERING_HONORS = {
  ceremonyName: "The Gathering Inaugural Honors 2027",
  tagline: "Honoring those who preserve, illuminate, and make Black history.",
  independenceNote:
    "Honorees are selected by TBHF on merit and mission, independent of sponsorship.",
} as const;

export const GATHERING_EVENT = {
  name: "The Gathering",
  subtitle: "Black Tech, AI & Business Mixer",
  slug: "the-gathering-2027",
  dateLabel: "Wednesday, January 6, 2027",
  timeLabel: "8:00–10:00 PM PT",
  venueName: "Foreign Exchange",
  venueAddressLine1: "200 Hoover Ave, Unit 150",
  venue: "Foreign Exchange, Las Vegas Arts District",
  city: "Las Vegas, NV",
  cesNote: "During CES week",
  capacity: 100,
  rsvpLabel: "Free RSVP on Luma — sold out; join the waitlist",
  soldOut: true,
} as const;

/** Pacific Standard Time (UTC−8) on the event date — Las Vegas uses PST in early January. */
export const GATHERING_EVENT_PACIFIC_OFFSET = "-08:00" as const;

/** Canonical start instant from `dateLabel` + published start time. */
export const GATHERING_EVENT_START_ISO = `2027-01-06T20:00:00${GATHERING_EVENT_PACIFIC_OFFSET}` as const;

/** Canonical end instant from `dateLabel` + published end time (10:00 PM PT). */
export const GATHERING_EVENT_END_ISO = `2027-01-06T22:00:00${GATHERING_EVENT_PACIFIC_OFFSET}` as const;

/** Site announcement banner hidden from this instant onward (after the event ends). */
export const GATHERING_ANNOUNCEMENT_BANNER_CUTOFF_MS = Date.parse(
  GATHERING_EVENT_END_ISO
);