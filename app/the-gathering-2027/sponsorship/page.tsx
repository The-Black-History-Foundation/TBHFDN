import Layout from "@/components/common/Layout";
import PDFViewer from "@/components/PDFViewer";
import {
  GATHERING_2027_SPONSORSHIP_PDF_FILENAME,
  GATHERING_2027_SPONSORSHIP_PDF_PATH,
  GATHERING_DONATE_URL,
  GATHERING_EVENT,
  GATHERING_REGISTRATION_URL,
  GATHERING_SPONSOR_CONTACT,
  GATHERING_SPONSOR_LOGO_DEADLINE_LABEL,
} from "@/lib/the-gathering";
import type { Metadata } from "next";

const pageTitle = "The Gathering 2027 Sponsorship Package";

export const metadata: Metadata = {
  title: `${pageTitle} | The Black History Foundation`,
  description: pageTitle,
  openGraph: {
    title: `${pageTitle} | The Black History Foundation`,
    description: pageTitle,
    url: "/the-gathering-2027/sponsorship",
    siteName: "The Black History Foundation",
    images: [
      {
        url: "/Logos/TBHF_Logo_Full Color.png",
        width: 1200,
        height: 630,
        alt: "The Black History Foundation — The Gathering",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | The Black History Foundation`,
    description: pageTitle,
    images: ["/Logos/TBHF_Logo_Full Color.png"],
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function Gathering2027SponsorshipPage() {
  const { name, title, email, bookingUrl } = GATHERING_SPONSOR_CONTACT;

  return (
    <Layout>
      <section className="pt-28 pb-12 md:pt-32 md:pb-16 bg-[var(--primary)] text-white">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl text-center">
          <h1 className="font-neue-kabel font-black text-3xl md:text-4xl lg:text-5xl mb-4">
            {pageTitle}
          </h1>
          <p className="font-helvetica text-gray-200 text-lg">
            {GATHERING_EVENT.dateLabel} · {GATHERING_EVENT.timeLabel} ·{" "}
            {GATHERING_EVENT.venueName}, {GATHERING_EVENT.city}
          </p>
        </div>
      </section>

      <section className="py-10 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl font-helvetica text-[var(--text-secondary)] text-base md:text-lg space-y-4">
          <p>
            Sponsorship tiers, benefits, and add-ons are unchanged from this package.
            Guest RSVP is free on{" "}
            <a
              href={GATHERING_REGISTRATION_URL}
              className="text-[var(--primary)] font-semibold underline underline-offset-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              Luma
            </a>
            ; the event is at capacity, so new registrants join the waitlist.
          </p>
          <p>
            Contact {name}, {title}, at{" "}
            <a href={`mailto:${email}`} className="text-[var(--primary)] font-semibold underline">
              {email}
            </a>{" "}
            or{" "}
            <a
              href={bookingUrl}
              className="text-[var(--primary)] font-semibold underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              schedule a conversation
            </a>
            . You may also pay at{" "}
            <a href={GATHERING_DONATE_URL} className="text-[var(--primary)] font-semibold underline">
              tbhfdn.org/donate
            </a>{" "}
            with a note naming your sponsorship.
          </p>
          <p>
            Sponsor logos and artwork for event materials are due by{" "}
            {GATHERING_SPONSOR_LOGO_DEADLINE_LABEL}.
          </p>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-white">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <PDFViewer
            pdfPath={GATHERING_2027_SPONSORSHIP_PDF_PATH}
            pdfName={GATHERING_2027_SPONSORSHIP_PDF_FILENAME}
            showActionLinks
            downloadButtonClassName="flex items-center justify-center gap-2 bg-[var(--secondary)] text-[var(--accent-black)] py-3 px-6 rounded-md font-helvetica font-bold hover:bg-opacity-90 transition-colors w-full sm:w-auto"
            openLinkLabel="Open the PDF"
            mobileHint="Many mobile browsers cannot display an embedded PDF. Use Open the PDF or Download PDF below."
          />
        </div>
      </section>
    </Layout>
  );
}