import type { HTMLAttributes } from "react";
import { Text } from "./typography";

export type BadgeTone = "up" | "down" | "paused" | "draft" | "public";

/**
 * Small status chip with a dot + label — never color alone.
 * Tones: `up`, `down`, `paused`, `draft` (gray) and `public` (blue).
 */
export function Badge({
  tone = "paused",
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={["oui-badge", `oui-badge--${tone}`, className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <Text size="xs" bold>
        {children}
      </Text>
    </span>
  );
}
