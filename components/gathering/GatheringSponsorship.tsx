import Link from "next/link";

const GatheringSponsorship = () => {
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
          <p className="font-neue-kabel font-bold text-xl mb-6">
            Interested in sponsoring?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-[var(--secondary)] text-[var(--accent-black)] font-helvetica font-bold py-3 px-8 rounded-md hover:bg-opacity-90 transition-colors"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GatheringSponsorship;