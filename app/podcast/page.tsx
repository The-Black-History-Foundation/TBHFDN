import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Podcast | The Black History Foundation",
  description: "Podcast — coming soon.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

const Page = () => {
  return <div>PodcastPage;</div>;
};

export default Page;
