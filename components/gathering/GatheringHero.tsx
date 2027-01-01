"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/common/Button";
import {
  GATHERING_CES_PASS_REQUEST_URL,
  GATHERING_EVENT,
  GATHERING_REGISTRATION_URL,
  GATHERING_WAITLIST_CTA_LABEL,
} from "@/lib/the-gathering";

const VENUE_IMAGE_SRC = "/images/the-gathering-2027-venue.jpg";
const VENUE_IMAGE_WIDTH = 640;
const VENUE_IMAGE_HEIGHT = 480;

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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl lg:max-w-none"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-[var(--secondary)] text-[var(--accent-black)] font-helvetica font-medium text-sm mb-4">
              {GATHERING_EVENT.cesNote}
            </span>
            {GATHERING_EVENT.soldOut ? (
              <p
                className="mb-4 inline-flex items-center rounded-lg border-2 border-[var(--secondary)] bg-[var(--secondary)] px-4 py-2 font-neue-kabel text-lg font-black uppercase tracking-wide text-[var(--accent-black)] md:text-xl"
                role="status"
              >
                Sold out
              </p>
            ) : null}
            <h1 className="font-neue-kabel font-black text-4xl md:text-5xl lg:text-6xl leading-tight mb-3">
              {GATHERING_EVENT.name}
            </h1>
            <p className="font-neue-kabel font-bold text-xl md:text-2xl text-[var(--secondary)] mb-6">
              {GATHERING_EVENT.subtitle}
            </p>
            <p className="font-helvetica text-lg md:text-xl text-gray-200 mb-6">
              TBHF&apos;s inaugural fundraiser during CES week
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
                <span className="text-[var(--secondary)] font-bold">Location: </span>
                {GATHERING_EVENT.venueName}, {GATHERING_EVENT.city}
                <span className="block mt-1 text-sm text-gray-300 font-normal">
                  {GATHERING_EVENT.venueAddressLine1}
                </span>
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
                {GATHERING_WAITLIST_CTA_LABEL}
              </Button>
              <Button
                href="/the-gathering-2027/sponsorship"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10"
              >
                Sponsorship
              </Button>
            </div>
            <p className="mt-6 font-helvetica text-sm text-gray-300 max-w-xl">
              Attending CES and need badge access?{" "}
              <a
                href={GATHERING_CES_PASS_REQUEST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--secondary)] font-medium underline underline-offset-2 hover:text-white transition-colors"
              >
                Request a complimentary CES 2027 pass
              </a>{" "}
              through Access to Innovation (separate from this mixer RSVP).
            </p>
          </motion.div>

          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-full max-w-[640px] mx-auto lg:mx-0 lg:ml-auto lg:justify-self-end"
          >
            <div className="overflow-hidden rounded-xl border border-white/20 shadow-lg shadow-black/25 bg-black/20">
              <Image
                src={VENUE_IMAGE_SRC}
                alt="Foreign Exchange lounge interior in the Las Vegas Arts District"
                width={VENUE_IMAGE_WIDTH}
                height={VENUE_IMAGE_HEIGHT}
                priority
                sizes="(max-width: 1024px) min(100vw - 2rem, 640px), 640px"
                className="w-full h-auto aspect-[4/3] object-cover"
              />
            </div>
            <figcaption className="mt-3 font-helvetica text-sm text-gray-300 text-center lg:text-right">
              {GATHERING_EVENT.venueName}
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
};

export default GatheringHero;