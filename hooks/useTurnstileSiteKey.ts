"use client";

import { useEffect, useState } from "react";

export function useTurnstileSiteKey(enabled = true) {
  const [siteKey, setSiteKey] = useState("");
  const [loading, setLoading] = useState(enabled);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return;
    }
    setLoading(true);
    let cancelled = false;

    fetch("/api/turnstile-config")
      .then((res) => res.json())
      .then((data: { siteKey?: string }) => {
        if (!cancelled) {
          setSiteKey(typeof data.siteKey === "string" ? data.siteKey.trim() : "");
        }
      })
      .catch(() => {
        if (!cancelled) setSiteKey("");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return { siteKey, loading };
}
