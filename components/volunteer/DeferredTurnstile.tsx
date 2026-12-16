"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Turnstile = dynamic(
  () => import("@marsidev/react-turnstile").then((m) => m.Turnstile),
  { ssr: false }
);

type DeferredTurnstileProps = {
  siteKey: string;
  turnstileKey: number;
  onSuccess: (token: string) => void;
  onExpire: () => void;
  onError: () => void;
  /** When true, load the Turnstile script and widget. */
  active: boolean;
};

export default function DeferredTurnstile({
  siteKey,
  turnstileKey,
  onSuccess,
  onExpire,
  onError,
  active,
}: DeferredTurnstileProps) {
  const [armed, setArmed] = useState(active);

  useEffect(() => {
    if (active) {
      setArmed(true);
      return;
    }
    const onFirstInput = () => setArmed(true);
    window.addEventListener("pointerdown", onFirstInput, {
      once: true,
      passive: true,
    });
    window.addEventListener("keydown", onFirstInput, { once: true });
    return () => {
      window.removeEventListener("pointerdown", onFirstInput);
      window.removeEventListener("keydown", onFirstInput);
    };
  }, [active]);

  if (!armed) {
    return null;
  }

  return (
    <Turnstile
      key={turnstileKey}
      siteKey={siteKey}
      onSuccess={onSuccess}
      onExpire={onExpire}
      onError={onError}
    />
  );
}