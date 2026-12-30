"use client";

import Link from "next/link";
import { trackDonateClick } from "@/lib/google-analytics";

const DONATE_FORM_HASH = "#donate-form";

const YearEndGivingBanner = () => {
  return (
    <section
      className="bg-[var(--accent-black)] text-white border-b-4 border-[var(--secondary)]"
      aria-labelledby="year-end-giving-banner-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 py-6 md:py-8 pt-28 md:pt-32">
        <div className="max-w-4xl mx-auto text-center md:text-left md:flex md:items-center md:gap-8">
          <div className="md:flex-1">
            <h2
              id="year-end-giving-banner-heading"
              className="font-neue-kabel font-bold text-2xl md:text-3xl mb-3 text-[var(--secondary)]"
            >
              Give before December 31
            </h2>
            <p className="font-helvetica text-base md:text-lg text-gray-200 mb-0 leading-relaxed">
              Your year-end gift helps The Black History Foundation preserve
              and share Black history for future generations. TBHF is a 501(c)(3)
              nonprofit (EIN 93-2176256); gifts are tax-deductible to the extent
              allowed by law.
            </p>
          </div>
          <div className="mt-6 md:mt-0 shrink-0 flex justify-center md:justify-end">
            <Link
              href={DONATE_FORM_HASH}
              className="font-helvetica font-bold rounded-md inline-flex items-center justify-center transition-all duration-300 bg-[var(--secondary)] text-[var(--accent-black)] hover:bg-[var(--secondary-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--secondary-light)] text-lg px-8 py-4"
              onClick={() =>
                trackDonateClick(`/donate${DONATE_FORM_HASH}`, {
                  method: "year_end_banner",
                })
              }
            >
              Give now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default YearEndGivingBanner;
