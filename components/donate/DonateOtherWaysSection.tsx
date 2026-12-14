"use client";

import {
  ENGIVEN_CRYPTO_DONATION_URL,
  ENGIVEN_STOCK_DONATION_URL,
} from "@/lib/engiven-donation";
import { trackDonateClick } from "@/lib/google-analytics";

const buttonClassName =
  "inline-flex items-center justify-center bg-[var(--primary)] text-white px-6 py-3 rounded-md hover:bg-[var(--primary-dark)] transition-colors font-helvetica font-medium";

const DonateOtherWaysSection = () => {
  return (
    <section
      id="other-ways-to-give"
      className="py-12 md:py-16"
      aria-labelledby="other-ways-to-give-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-100 text-center">
          <h2
            id="other-ways-to-give-heading"
            className="font-neue-kabel font-bold text-2xl mb-3 text-[var(--text-primary)]"
          >
            Other ways to give
          </h2>
          <p className="font-helvetica text-[var(--text-secondary)] mb-6">
            Give cryptocurrency or appreciated stock securely through Engiven.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
            <a
              href={ENGIVEN_CRYPTO_DONATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClassName}
              onClick={() =>
                trackDonateClick(ENGIVEN_CRYPTO_DONATION_URL, {
                  method: "crypto",
                })
              }
            >
              Donate Cryptocurrency
            </a>
            <a
              href={ENGIVEN_STOCK_DONATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClassName}
              onClick={() =>
                trackDonateClick(ENGIVEN_STOCK_DONATION_URL, {
                  method: "stock",
                })
              }
            >
              Donate Stock
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonateOtherWaysSection;