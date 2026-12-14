import Button from "@/components/common/Button";
import {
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
            Reserve your spot through our secure Zeffy registration page.
          </p>
          {registrationUrl ? (
            <Button href={registrationUrl} variant="primary" size="lg" external>
              RSVP on Zeffy
            </Button>
          ) : (
            <p className="font-helvetica text-[var(--text-secondary)]">
              Registration link coming soon.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default GatheringRegistration;