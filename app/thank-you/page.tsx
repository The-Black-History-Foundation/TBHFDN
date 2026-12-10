import type { Metadata } from "next";
import Image from "next/image";
import DonationThankYouTracker from "@/components/donate/DonationThankYouTracker";

export const metadata: Metadata = {
  title: "Thank You | The Black History Foundation",
  description:
    "Thank you for supporting The Black History Foundation.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ src?: string }>;
}) {
  const params = await searchParams;
  const source = params?.src?.trim() || undefined;

  return (
    <>
      <DonationThankYouTracker source={source} />
      <div className="min-h-[min(100vh,720px)] bg-[var(--bg-primary)] flex flex-col items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-md flex flex-col items-center text-center">
          <a href="/" target="_top" rel="noopener noreferrer" className="mb-6">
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

          <h1 className="font-neue-kabel font-bold text-2xl sm:text-3xl mb-3 text-[var(--accent-black)]">
            Thank you for your gift
          </h1>

          <p className="font-helvetica text-[var(--text-secondary)] text-base sm:text-lg mb-6 leading-relaxed">
            Your support helps The Black History Foundation protect, preserve,
            and empower—safeguarding Black history for future generations.
          </p>

          <p className="font-helvetica text-sm text-[var(--text-secondary)] mb-8">
            A receipt and confirmation message from Zeffy should arrive in your
            inbox shortly.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center w-full max-w-sm">
            <a
              href="/"
              target="_top"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[var(--primary)] text-white font-helvetica font-bold py-3 px-6 rounded-md hover:bg-[var(--primary-dark)] transition-colors"
            >
              Return to our website
            </a>
            <a
              href="/volunteer"
              target="_top"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border-2 border-[var(--primary)] text-[var(--primary)] font-helvetica font-bold py-3 px-6 rounded-md hover:bg-[var(--primary)] hover:text-white transition-colors"
            >
              Volunteer with us
            </a>
          </div>
        </div>
      </div>
    </>
  );
}