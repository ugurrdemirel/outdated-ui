import type { HTMLAttributes, ReactNode } from "react";
import { Text } from "./typography";

/** Small chip without the status dot — for arbitrary labels (tags, categories). */
export function Tag({
  tone = "default",
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement> & {
  tone?: "default" | "blue" | "green" | "red";
}) {
  return (
    <span
      className={[
        "oui-tag",
        tone !== "default" ? `oui-tag--${tone}` : undefined,
        className,
      ]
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
