import Layout from "@/components/common/Layout";
import GatheringMarketingKitContent from "@/components/gathering/GatheringMarketingKitContent";
import { readFileSync } from "fs";
import path from "path";
import type { Metadata } from "next";

function getGatheringPressReleaseText(): string {
  const filePath = path.join(process.cwd(), "lib/gathering-press-release.txt");
  return readFileSync(filePath, "utf8");
}

const pageTitle = "The Gathering 2027 Marketing Kit";

export const metadata: Metadata = {
  title: `${pageTitle} | The Black History Foundation`,
  description: pageTitle,
  openGraph: {
    title: `${pageTitle} | The Black History Foundation`,
    description: pageTitle,
    url: "/the-gathering-2027/marketing-kit",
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

export default function Gathering2027MarketingKitPage() {
  const pressRelease = getGatheringPressReleaseText();

  return (
    <Layout>
      <section className="pt-28 pb-12 md:pt-32 md:pb-16 bg-[var(--primary)] text-white">
        <div className="container mx-auto px-4 sm:px-6">
          <h1 className="font-neue-kabel font-black text-3xl md:text-4xl lg:text-5xl text-center max-w-4xl mx-auto">
            {pageTitle}
          </h1>
          <p className="mt-4 text-center font-helvetica text-white/90 max-w-2xl mx-auto text-base md:text-lg">
            Partner and volunteer social assets for The Gathering during CES
            week. The event is sold out — share the waitlist and donation links
            in your posts.
          </p>
        </div>
      </section>

      <GatheringMarketingKitContent pressRelease={pressRelease} />
    </Layout>
  );
}