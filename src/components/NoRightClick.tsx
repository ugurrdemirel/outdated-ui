"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/**
 * The legendary right-click protection for your image gallery.
 * Wraps any content in a no-contextmenu spell; `silent` gives you the
 * era's understated `return false`, the default gives you the alert.
 */
export function NoRightClick({
  message = "Please don't right-click on this page!",
  silent = false,
  children,
}: {
  message?: string;
  /** `true` = the era's silent `return false`. No alert. Very polite. */
  silent?: boolean;
  children: ReactNode;
}) {
  const hostRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const onContextMenu = (event: MouseEvent) => {
      event.preventDefault();
      if (!silent) alert(message);
    };
    host.addEventListener("contextmenu", onContextMenu);
    return () => host.removeEventListener("contextmenu", onContextMenu);
  }, [message, silent]);

  return (
    <span ref={hostRef} style={{ display: "contents" }}>
      {children}
    </span>
  );
}
