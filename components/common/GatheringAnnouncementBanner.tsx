"use client";

import Link from "next/link";
import { forwardRef } from "react";
import { GATHERING_EVENT } from "@/lib/the-gathering";
import { ChevronRight } from "lucide-react";

const GatheringAnnouncementBanner = forwardRef<HTMLDivElement>(
  function GatheringAnnouncementBanner(_props, ref) {
    const href = `/${GATHERING_EVENT.slug}`;
    const detail = `${GATHERING_EVENT.dateLabel} · ${GATHERING_EVENT.timeLabel} · ${GATHERING_EVENT.venue}, ${GATHERING_EVENT.city}`;

    return (
      <div
        ref={ref}
        className="fixed top-0 left-0 right-0 z-[60] bg-[var(--accent-black)] text-white border-b-2 border-[var(--secondary)]"
        role="region"
        aria-label={`${GATHERING_EVENT.name} announcement`}
      >
        <div className="container mx-auto px-3 sm:px-4 py-2 sm:py-2.5">
          <Link
            href={href}
            className="group flex items-center justify-center gap-2 sm:gap-3 min-h-[44px] text-center font-helvetica text-xs sm:text-sm leading-snug text-white hover:text-[var(--secondary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--secondary)] rounded-sm"
          >
            <span className="font-neue-kabel font-bold text-[var(--secondary)] shrink-0">
              {GATHERING_EVENT.name}
            </span>
            <span className="hidden min-[420px]:inline text-gray-200 group-hover:text-inherit">
              {detail}
            </span>
            <span className="min-[420px]:hidden text-gray-200 group-hover:text-inherit truncate max-w-[12rem]">
              {GATHERING_EVENT.cesNote}
            </span>
            <span className="inline-flex items-center gap-0.5 font-bold shrink-0 underline-offset-2 group-hover:underline">
              Details
              <ChevronRight
                size={16}
                className="shrink-0"
                aria-hidden
              />
            </span>
          </Link>
        </div>
      </div>
    );
  }
);

export default GatheringAnnouncementBanner;