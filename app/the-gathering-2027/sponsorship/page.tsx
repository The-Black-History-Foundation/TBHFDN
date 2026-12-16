import Layout from "@/components/common/Layout";
import PDFViewer from "@/components/PDFViewer";
import {
  GATHERING_2027_SPONSORSHIP_PDF_FILENAME,
  GATHERING_2027_SPONSORSHIP_PDF_PATH,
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
  return (
    <Layout>
      <section className="pt-28 pb-12 md:pt-32 md:pb-16 bg-[var(--primary)] text-white">
        <div className="container mx-auto px-4 sm:px-6">
          <h1 className="font-neue-kabel font-black text-3xl md:text-4xl lg:text-5xl text-center max-w-4xl mx-auto">
            {pageTitle}
          </h1>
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