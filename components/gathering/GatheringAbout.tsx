"use client";

import SectionHeading from "@/components/common/SectionHeading";
import { GATHERING_EVENT, GATHERING_WIKI_URL } from "@/lib/the-gathering";

const GatheringAbout = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            centered
            subtitle="About the event"
            title="Black tech, AI, business—and Black history"
            description={`${GATHERING_EVENT.name}: ${GATHERING_EVENT.subtitle} is TBHF's inaugural fundraiser, bringing founders, technologists, and community leaders together during CES week.`}
          />
          <p className="font-helvetica text-[var(--text-secondary)] text-lg leading-relaxed text-center">
            Join us at {GATHERING_EVENT.venueName} in the Las Vegas Arts District
            for networking, the public launch of the{" "}
            <a
              href={GATHERING_WIKI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--primary)] font-semibold underline underline-offset-2"
            >
              Black History Wiki
            </a>
            , and an evening that recognizes those who preserve, illuminate, and
            make Black history.
          </p>
        </div>
      </div>
    </section>
  );
};

export default GatheringAbout;