import Link from "next/link";
import {
  GATHERING_DONATE_URL,
  GATHERING_SPONSOR_CONTACT,
} from "@/lib/the-gathering";

const GatheringSponsorship = () => {
  const { name, title, email, bookingUrl } = GATHERING_SPONSOR_CONTACT;

  return (
    <section id="sponsorship" className="py-16 md:py-24 bg-[var(--primary)] text-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-neue-kabel font-black text-3xl md:text-4xl mb-4">
            Sponsorship
          </h2>
          <p className="font-helvetica text-gray-200 text-lg mb-8">
            Partner with The Black History Foundation to support The Gathering and
            our mission to protect, preserve, and empower Black history.
          </p>
          <p className="font-helvetica text-gray-200 text-base mb-8">
            Review tier details in the sponsorship package, then email us, schedule a
            call, or pay online with a note naming your sponsorship level.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Link
              href="/the-gathering-2027/sponsorship"
              className="inline-flex items-center justify-center bg-[var(--secondary)] text-[var(--accent-black)] font-helvetica font-bold py-3 px-8 rounded-md hover:bg-opacity-90 transition-colors"
            >
              View sponsorship package
            </Link>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border-2 border-white text-white font-helvetica font-bold py-3 px-8 rounded-md hover:bg-white/10 transition-colors"
            >
              Schedule with Michael
            </a>
          </div>
          <p className="font-neue-kabel font-bold text-lg mb-2">{name}</p>
          <p className="font-helvetica text-gray-300 text-sm mb-4">{title}</p>
          <p className="font-helvetica text-gray-200 mb-2">
            <a href={`mailto:${email}`} className="text-[var(--secondary)] underline underline-offset-2">
              {email}
            </a>
          </p>
          <p className="font-helvetica text-gray-200 text-sm">
            Pay at{" "}
            <a
              href={GATHERING_DONATE_URL}
              className="text-[var(--secondary)] underline underline-offset-2"
            >
              tbhfdn.org/donate
            </a>{" "}
            and note your sponsorship in the donation message.
          </p>
        </div>
      </div>
    </section>
  );
};

export default GatheringSponsorship;