"use client";

import { useState } from "react";
import type { ReactNode } from "react";

/**
 * The `onmouseover="window.status='…'"` trick. Setting `window.status`
 * is still attempted, for historical accuracy — modern browsers ignore
 * it, so the message appears in a fake browser status pill pinned to the
 * bottom-left corner, exactly where the real one used to live.
 */
export function StatusScript({
  message,
  children,
}: {
  /** What `window.status` would have said. */
  message: string;
  children: ReactNode;
}) {
  const [text, setText] = useState<string | null>(null);

  const show = () => {
    try {
      window.status = message;
    } catch {
      /* the 2026s took it away */
    }
    setText(message);
  };
  const hide = () => setText(null);

  return (
    <span onMouseEnter={show} onMouseLeave={hide}>
      {children}
      {text ? <span className="oui-status-script">{text}</span> : null}
    </span>
  );
}
