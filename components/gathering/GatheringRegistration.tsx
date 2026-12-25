import Button from "@/components/common/Button";
import {
  GATHERING_CES_PASS_REQUEST_URL,
  GATHERING_EVENT,
  GATHERING_REGISTRATION_URL,
} from "@/lib/the-gathering";

const GatheringRegistration = () => {
  const registrationUrl = GATHERING_REGISTRATION_URL.trim();

  return (
    <section id="registration" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-neue-kabel font-black text-3xl md:text-4xl text-[var(--text-primary)] mb-4">
            Registration &amp; RSVP
          </h2>
          <p className="font-helvetica text-[var(--text-secondary)] text-lg mb-4">
            {GATHERING_EVENT.rsvpLabel}. Capacity is limited to{" "}
            {GATHERING_EVENT.capacity} guests.
          </p>
          <p className="font-helvetica text-[var(--text-secondary)] text-lg mb-8">
            The Gathering on January 6 is a separate, free CES-week networking
            mixer. Reserve your spot through our Luma event page.
          </p>
          {registrationUrl ? (
            <Button href={registrationUrl} variant="primary" size="lg" external>
              RSVP on Luma
            </Button>
          ) : (
            <p className="font-helvetica text-[var(--text-secondary)]">
              Registration link coming soon.
            </p>
          )}

          <aside
            className="mt-12 text-left bg-[var(--bg-secondary)] p-6 md:p-8 rounded-lg border-l-4 border-[var(--primary)]"
            aria-labelledby="ces-pass-heading"
          >
            <h3
              id="ces-pass-heading"
              className="font-neue-kabel font-black text-xl md:text-2xl text-[var(--text-primary)] mb-3"
            >
              Need a CES badge?
            </h3>
            <p className="font-helvetica text-[var(--text-secondary)] text-base md:text-lg mb-4">
              Through TBHF&apos;s{" "}
              <span className="font-bold text-[var(--text-primary)]">
                Access to Innovation
              </span>{" "}
              initiative, we are offering a limited number of complimentary CES
              2027 Standard Passes ($350 value) to eligible attendees who would
              otherwise face financial barriers to attending CES.
            </p>
            <p className="font-helvetica text-[var(--text-secondary)] text-sm md:text-base mb-4">
              Passes include access to the CES exhibit floor, keynotes, Great
              Minds sessions, and select conference programming. Travel, lodging,
              and Premium Pass programming are not included. Passes are limited
              and subject to eligibility and CES approval.
            </p>
            <Button
              href={GATHERING_CES_PASS_REQUEST_URL}
              variant="outline"
              size="md"
              external
            >
              Request a free CES 2027 pass
            </Button>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default GatheringRegistration;