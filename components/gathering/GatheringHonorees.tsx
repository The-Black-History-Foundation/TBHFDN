"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/common/SectionHeading";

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
          subtitle="Honorees"
          title="Three generations of excellence"
          description="Honoree announcements will be shared as the program is finalized. Categories include:"
        />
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