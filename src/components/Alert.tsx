import type { HTMLAttributes, ReactNode } from "react";
import { Text } from "./typography";

type AlertTone = "down" | "up" | "info";

const ICONS: Record<AlertTone, ReactNode> = {
  down: (
    <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M8 1.8 15 14H1z" fill="#b3362f" stroke="#8f231d" strokeWidth="1" strokeLinejoin="round" />
      <rect x="7.3" y="5.8" width="1.4" height="4.2" rx="0.7" fill="#ffffff" />
      <rect x="7.3" y="11.2" width="1.4" height="1.6" rx="0.7" fill="#ffffff" />
    </svg>
  ),
  up: (
    <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="6.5" fill="#6f9e4b" stroke="#4d7a33" strokeWidth="1" />
      <path d="m4.8 8.2 2.1 2.1 4.3-4.6" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  info: (
    <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="6.5" fill="#4f83c4" stroke="#2f5c96" strokeWidth="1" />
      <rect x="7.3" y="6.8" width="1.4" height="4.4" rx="0.7" fill="#ffffff" />
      <circle cx="8" cy="4.6" r="0.9" fill="#ffffff" />
    </svg>
  ),
};

/**
 * Full-width banner for states that deserve a paragraph: outages,
 * incidents, confirmations. One tone, one triangle — the era way.
 * Use `role="alert"` via the `role` prop when announcing a live problem.
 */
export function Alert({
  tone = "info",
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  tone?: AlertTone;
}) {
  return (
    <div
      className={["oui-alert", `oui-alert--${tone}`, className].filter(Boolean).join(" ")}
      {...props}
    >
      <span className="oui-alert-icon">{ICONS[tone]}</span>
      <Text as="div" size="sm" className="oui-alert-text">
        {children}
      </Text>
    </div>
  );
}
