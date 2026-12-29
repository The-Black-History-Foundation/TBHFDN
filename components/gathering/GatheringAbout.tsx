"use client";

import SectionHeading from "@/components/common/SectionHeading";
import { GATHERING_EVENT } from "@/lib/the-gathering";

const GatheringAbout = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            centered
            subtitle="About the event"
            title="Celebrate history makers and innovators"
            description="The Gathering is a fundraiser for The Black History Foundation, bringing our community together during CES week in Las Vegas to honor Black history makers and innovators across generations."
          />
          <p className="font-helvetica text-[var(--text-secondary)] text-lg leading-relaxed text-center">
            Join us for an evening in the {GATHERING_EVENT.venue} as we recognize those who
            have shaped Black history, those driving innovation today, and the next
            generation carrying the work forward.
          </p>
        </div>
      </div>
    </section>
  );
};

export default GatheringAbout;