"use client";

import { useEffect, useRef } from "react";
import { trackGatheringRsvp } from "@/lib/google-analytics";
import { GATHERING_EVENT } from "@/lib/the-gathering";

/**
 * Fires gathering_rsvp once when gtag is available (including inside Zeffy embed iframes).
 * Does not fire donation_completed or Google Ads donation conversions.
 */
export default function GatheringThankYouTracker() {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) {
      return;
    }

    const params = {
      event_name: "the_gathering_2027",
      event_slug: GATHERING_EVENT.slug,
      registration_source: "zeffy",
    };

    const fire = (): boolean => {
      if (fired.current || typeof window.gtag !== "function") {
        return fired.current;
      }
      fired.current = true;
      trackGatheringRsvp(params);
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
  }, []);

  return null;
}