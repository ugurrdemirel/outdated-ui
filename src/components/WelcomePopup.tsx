"use client";

import { useEffect } from "react";

/**
 * The body-onload greeting. Renders nothing — it simply greets,
 * the moment the page is ready. The era never asked for consent;
 * this one at least waits `delay` ms so hydration can finish first.
 */
export function WelcomePopup({
  message = "Welcome to my website! Please sign the guestbook on your way out.",
  delay = 300,
}: {
  message?: string;
  delay?: number;
}) {
  useEffect(() => {
    if (delay <= 0) {
      alert(message);
      return;
    }
    const timer = window.setTimeout(() => alert(message), delay);
    return () => window.clearTimeout(timer);
  }, [message, delay]);

  return null;
}
