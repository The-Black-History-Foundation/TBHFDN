import type { Metadata } from "next";
import Image from "next/image";
import GatheringThankYouTracker from "@/components/gathering/GatheringThankYouTracker";
import { GATHERING_EVENT } from "@/lib/the-gathering";

export const metadata: Metadata = {
  title: "RSVP Confirmed | The Gathering 2027",
  description: `Thank you for RSVPing to ${GATHERING_EVENT.name}.`,
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function GatheringThankYouPage() {
  return (
    <>
      <GatheringThankYouTracker />
      <div className="min-h-[min(100vh,720px)] bg-[var(--bg-primary)] flex flex-col items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-md flex flex-col items-center text-center">
          <a
            href="/the-gathering-2027"
            target="_top"
            rel="noopener noreferrer"
            className="mb-6"
          >
            <Image
              src="/Logos/TBHF_Logo_Full Color.png"
              alt="The Black History Foundation"
              width={160}
              height={48}
              className="h-12 w-auto"
              priority
            />
          </a>

          <div
            className="flex shrink-0 items-center justify-center w-16 h-16 rounded-full mb-5 bg-[var(--primary)]/10 text-[var(--primary)]"
            aria-hidden
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <p className="font-helvetica text-sm text-[var(--secondary)] font-medium mb-2">
            {GATHERING_EVENT.cesNote}
          </p>

          <h1 className="font-neue-kabel font-bold text-2xl sm:text-3xl mb-3 text-[var(--accent-black)]">
            You&apos;re registered for {GATHERING_EVENT.name}
          </h1>

          <p className="font-helvetica text-[var(--text-secondary)] text-base sm:text-lg mb-6 leading-relaxed">
            Thank you for reserving your spot. We look forward to celebrating
            Black history makers and innovators with you at this fundraiser for
            The Black History Foundation.
          </p>

          <ul className="font-helvetica text-left text-[var(--text-secondary)] text-sm sm:text-base space-y-2 mb-6 w-full max-w-sm">
            <li>
              <span className="font-bold text-[var(--accent-black)]">
                Date:{" "}
              </span>
              {GATHERING_EVENT.dateLabel}
            </li>
            <li>
              <span className="font-bold text-[var(--accent-black)]">
                Time:{" "}
              </span>
              {GATHERING_EVENT.timeLabel}
            </li>
            <li>
              <span className="font-bold text-[var(--accent-black)]">
                Venue:{" "}
              </span>
              {GATHERING_EVENT.venueName}, {GATHERING_EVENT.venueAddressLine1},{" "}
              {GATHERING_EVENT.city}
            </li>
          </ul>

          <p className="font-helvetica text-sm text-[var(--text-secondary)] mb-8">
            A confirmation message from Luma should arrive in your inbox
            shortly.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center w-full max-w-sm">
            <a
              href="/the-gathering-2027"
              target="_top"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[var(--primary)] text-white font-helvetica font-bold py-3 px-6 rounded-md hover:bg-[var(--primary-dark)] transition-colors"
            >
              Event details
            </a>
            <a
              href="/"
              target="_top"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border-2 border-[var(--primary)] text-[var(--primary)] font-helvetica font-bold py-3 px-6 rounded-md hover:bg-[var(--primary)] hover:text-white transition-colors"
            >
              Return to our website
            </a>
          </div>
        </div>
      </div>
    </>
  );
}