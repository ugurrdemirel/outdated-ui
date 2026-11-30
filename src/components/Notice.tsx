import type { HTMLAttributes, ReactNode } from "react";
import { Text } from "./typography";

/**
 * The yellow flash-notice summary strip — the Rails/Basecamp classic,
 * set in 12px type. Use `.oui-notice-ok` / `.oui-notice-down` on
 * `<strong>` to tint highlighted fragments green or red.
 */
export function Notice({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={["oui-notice", className].filter(Boolean).join(" ")}
      role="status"
      {...props}
    >
      <Text size="sm">{children}</Text>
    </p>
  );
}

/** Green emphasized fragment inside a {@link Notice}. */
export function NoticeOk({ children }: { children: ReactNode }) {
  return <strong className="oui-notice-ok">{children}</strong>;
}

/** Red emphasized fragment inside a {@link Notice}. */
export function NoticeDown({ children }: { children: ReactNode }) {
  return <strong className="oui-notice-down">{children}</strong>;
}
