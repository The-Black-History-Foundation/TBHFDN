import Link from "next/link";
import Button from "@/components/common/Button";
import { GATHERING_REGISTRATION_URL } from "@/lib/the-gathering";

const GatheringRegistration = () => {
  const registrationUrl = GATHERING_REGISTRATION_URL.trim();

  return (
    <section id="registration" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-neue-kabel font-black text-3xl md:text-4xl text-[var(--text-primary)] mb-4">
            Registration &amp; RSVP
          </h2>
          <p className="font-helvetica text-[var(--text-secondary)] text-lg mb-8">
            Online registration for The Gathering is coming soon. Check back here
            for the official RSVP link, or reach out if you have questions before
            tickets open.
          </p>
          {registrationUrl ? (
            <Button href={registrationUrl} variant="primary" size="lg" external>
              Register for The Gathering
            </Button>
          ) : (
            <div className="bg-[var(--bg-secondary)] rounded-xl p-8 border border-gray-100">
              <p className="font-neue-kabel font-bold text-xl text-[var(--primary)] mb-4">
                Registration opening soon
              </p>
              <p className="font-helvetica text-[var(--text-secondary)] mb-6">
                Our team is finalizing the registration page. In the meantime,
                contact us and we&apos;ll keep you informed.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-[var(--primary)] text-white font-helvetica font-bold py-3 px-8 rounded-md hover:bg-[var(--primary-dark)] transition-colors"
              >
                Contact us
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default GatheringRegistration;