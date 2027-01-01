"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/common/SectionHeading";
import {
  GATHERING_HONOREES,
  GATHERING_HONORS,
  GATHERING_WIKI_URL,
} from "@/lib/the-gathering";

const CATEGORIES = [
  {
    title: "Past history makers",
    description:
      "Honoring legacies that laid the foundation for generations to come.",
  },
  {
    title: "Present innovators",
    description:
      "Recognizing leaders and creators advancing Black history and culture today.",
  },
  {
    title: "Future history makers",
    description:
      "Celebrating emerging voices who will shape the stories ahead.",
  },
] as const;

const GatheringHonorees = () => {
  return (
    <section className="py-16 md:py-24 bg-[var(--bg-secondary)]">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          centered
          subtitle="Honors & honorees"
          title={GATHERING_HONORS.ceremonyName}
          description={`${GATHERING_HONORS.tagline} The evening includes the launch of the Black History Wiki and this inaugural honors ceremony.`}
        />
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="font-helvetica text-[var(--text-secondary)] text-lg mb-4">
            Confirmed honorees (award titles to be announced):
          </p>
          <ul className="font-neue-kabel font-bold text-xl text-[var(--primary)] space-y-2">
            {GATHERING_HONOREES.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <p className="mt-6 font-helvetica text-[var(--text-secondary)]">
            Explore the{" "}
            <a
              href={GATHERING_WIKI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--primary)] font-semibold underline underline-offset-2"
            >
              Black History Wiki
            </a>{" "}
            launching at the event.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {CATEGORIES.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center"
            >
              <h3 className="font-neue-kabel font-bold text-xl text-[var(--primary)] mb-3">
                {category.title}
              </h3>
              <p className="font-helvetica text-[var(--text-secondary)]">
                {category.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GatheringHonorees;