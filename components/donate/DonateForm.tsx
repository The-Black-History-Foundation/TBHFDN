"use client";

import { trackDonateClick } from "@/lib/google-analytics";

const ZEFFY_DIRECT_DONATION_URL =
  "https://www.zeffy.com/en-US/donation-form/save-black-history";

const DonateForm = () => {
  return (
    <section id="donate-form" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <p className="text-center mb-4 font-helvetica text-[var(--text-secondary)]">
          Having trouble with the form?{" "}
          <a
            href={ZEFFY_DIRECT_DONATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center underline text-[var(--primary)] hover:text-[var(--primary-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
            onClick={() =>
              trackDonateClick(ZEFFY_DIRECT_DONATION_URL, {
                method: "zeffy_direct_fallback",
              })
            }
          >
            Complete your donation directly on Zeffy.
          </a>
        </p>
        <div style={{position:'relative', overflow:'hidden', height:1200, width:'100%'}}>
          <iframe 
            title='Donation form powered by Zeffy' 
            style={{position: 'absolute', border: 0, top:0, left:0, bottom:0, right:0, width:'100%', height:'100%'}}
            src='https://www.zeffy.com/embed/donation-form/save-black-history'
            allow="payment"
            allowTransparency={true}
          />
        </div>
      </div>
    </section>
  );
};

export default DonateForm;