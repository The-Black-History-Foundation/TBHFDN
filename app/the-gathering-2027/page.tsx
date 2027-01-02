import Layout from "@/components/common/Layout";
import GatheringHero from "@/components/gathering/GatheringHero";
import GatheringAbout from "@/components/gathering/GatheringAbout";
import GatheringHonorees from "@/components/gathering/GatheringHonorees";
import GatheringRegistration from "@/components/gathering/GatheringRegistration";
import GatheringSponsorship from "@/components/gathering/GatheringSponsorship";
import GatheringDonateCta from "@/components/gathering/GatheringDonateCta";
import type { Metadata } from "next";
import { generateGatheringEventSchema } from "@/app/structured-data";

const pageDescription =
  "The Gathering: Black Tech, AI & Business Mixer on Wednesday, January 6, 2027, 8:00–10:00 PM PT at Foreign Exchange in the Las Vegas Arts District during CES week—TBHF's inaugural fundraiser with the Black History Wiki launch and The Gathering Inaugural Honors 2027.";

export const metadata: Metadata = {
  title: "The Gathering 2027 | The Black History Foundation",
  description: pageDescription,
  keywords:
    "The Gathering, Black History Foundation fundraiser, Las Vegas, CES week, Black history makers, innovators",
  openGraph: {
    title: "The Gathering 2027 | The Black History Foundation",
    description: pageDescription,
    url: "/the-gathering-2027",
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
    title: "The Gathering 2027 | The Black History Foundation",
    description: pageDescription,
    images: ["/Logos/TBHF_Logo_Full Color.png"],
  },
};

export default function TheGathering2027Page() {
  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateGatheringEventSchema()),
        }}
      />
      <GatheringHero />
      <GatheringAbout />
      <GatheringHonorees />
      <GatheringRegistration />
      <GatheringSponsorship />
      <GatheringDonateCta />
    </Layout>
  );
}