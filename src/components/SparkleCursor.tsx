"use client";

import { useEffect, useRef } from "react";

const DEFAULT_COLORS = ["#f5c542", "#5f96dc", "#e05555", "#7df05a"];

/**
 * The cursor trail of legend: tiny sparkles that follow the mouse and
 * fade away. The library's first `"use client"` component — everything
 * else in the box renders on the server, but a cursor needs a cursor.
 */
export function SparkleCursor({
  character = "✦",
  colors = DEFAULT_COLORS,
  /** Minimum milliseconds between sparkles. */
  everyMs = 60,
}: {
  character?: string;
  colors?: string[];
  everyMs?: number;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const colorsKey = colors.join(",");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const palette = colorsKey.split(",");
    let last = 0;

    const onMove = (event: MouseEvent) => {
      const now = performance.now();
      if (now - last < everyMs) return;
      last = now;

      const sparkle = document.createElement("span");
      sparkle.className = "oui-sparkle";
      sparkle.textContent = character;
      sparkle.style.left = `${event.clientX + Math.round(Math.random() * 18 - 9)}px`;
      sparkle.style.top = `${event.clientY + Math.round(Math.random() * 18 - 9)}px`;
      sparkle.style.color = palette[Math.floor(Math.random() * palette.length)];
      host.appendChild(sparkle);
      sparkle.addEventListener("animationend", () => sparkle.remove(), { once: true });
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [character, colorsKey, everyMs]);

  return <div ref={hostRef} className="oui-sparkle-host" aria-hidden="true" />;
}
