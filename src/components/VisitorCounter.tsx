import type { HTMLAttributes, ReactNode } from "react";
import { Text } from "./typography";

/**
 * The green-on-black odometer of the 2000s web. The count is a prop —
 * the "live" increments were a CGI script and a reload button away.
 */
export function VisitorCounter({
  count,
  digits = 8,
  tone = "green",
  label = "You are visitor number",
  className,
}: {
  count: number;
  /** Zero-pad the odometer to this many cells. */
  digits?: number;
  tone?: "green" | "amber";
  label?: ReactNode;
  className?: string;
}) {
  const shown = String(Math.max(0, Math.floor(count)))
    .padStart(digits, "0")
    .slice(-digits);

  return (
    <span
      className={["oui-counter", `oui-counter--${tone}`, className]
        .filter(Boolean)
        .join(" ")}
    >
      <Text size="sm" muted>
        {label}{" "}
      </Text>
      <span className="oui-counter-digits" role="img" aria-label={shown}>
        {shown.split("").map((d, i) => (
          <span key={i} className="oui-counter-digit" aria-hidden="true">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}
