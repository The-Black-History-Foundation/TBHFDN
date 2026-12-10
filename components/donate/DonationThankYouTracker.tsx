"use client";

import { useEffect, useRef } from "react";
import { trackDonationCompleted } from "@/lib/google-analytics";

type DonationThankYouTrackerProps = {
  source?: string;
};

/**
 * Fires donation_completed once when gtag is available (including inside Zeffy embed iframes).
 */
export default function DonationThankYouTracker({
  source,
}: DonationThankYouTrackerProps) {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) {
      return;
    }

    const params =
      source && source.length > 0 ? { donation_source: source } : undefined;

    const fire = (): boolean => {
      if (fired.current || typeof window.gtag !== "function") {
        return fired.current;
      }
      fired.current = true;
      trackDonationCompleted(params);
      return true;
    };

    if (fire()) {
      return;
    }

    const intervalId = window.setInterval(() => {
      if (fire()) {
        window.clearInterval(intervalId);
      }
    }, 50);

    const timeoutId = window.setTimeout(() => {
      window.clearInterval(intervalId);
    }, 10_000);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
  }, [source]);

  return null;
}