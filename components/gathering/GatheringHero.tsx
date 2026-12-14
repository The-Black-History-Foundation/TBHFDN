"use client";

import { motion } from "framer-motion";
import Button from "@/components/common/Button";
import {
  GATHERING_EVENT,
  GATHERING_REGISTRATION_URL,
} from "@/lib/the-gathering";

const GatheringHero = () => {
  return (
    <section className="relative pt-32 pb-20 bg-[var(--primary)] text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="gatheringGrid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="20" cy="20" r="2" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gatheringGrid)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-[var(--secondary)] text-[var(--accent-black)] font-helvetica font-medium text-sm mb-4">
            {GATHERING_EVENT.cesNote}
          </span>
          <h1 className="font-neue-kabel font-black text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
            {GATHERING_EVENT.name}
          </h1>
          <p className="font-helvetica text-lg md:text-xl text-gray-200 mb-6">
            A fundraiser for The Black History Foundation
          </p>
          <ul className="font-helvetica text-base md:text-lg text-gray-100 space-y-2 mb-10">
            <li>
              <span className="text-[var(--secondary)] font-bold">Date: </span>
              {GATHERING_EVENT.dateLabel}
            </li>
            <li>
              <span className="text-[var(--secondary)] font-bold">Time: </span>
              {GATHERING_EVENT.timeLabel}
            </li>
            <li>
              <span className="text-[var(--secondary)] font-bold">Venue: </span>
              {GATHERING_EVENT.venue}, {GATHERING_EVENT.city}
            </li>
            <li>
              <span className="text-[var(--secondary)] font-bold">RSVP: </span>
              {GATHERING_EVENT.rsvpLabel}
            </li>
            <li>
              <span className="text-[var(--secondary)] font-bold">Capacity: </span>
              {GATHERING_EVENT.capacity} guests
            </li>
          </ul>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              href={GATHERING_REGISTRATION_URL}
              variant="secondary"
              size="lg"
              external
            >
              RSVP / Register
            </Button>
            <Button
              href="#sponsorship"
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white/10"
            >
              Sponsorship
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GatheringHero;