import type { CSSProperties, HTMLAttributes } from "react";

/**
 * The `<blink>` tag, reborn as a component. Hard on/off — the era
 * never faded anything. Use responsibly; the era never did.
 */
export function Blink({
  interval = 1,
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement> & {
  /** Seconds per on/off cycle. */
  interval?: number;
}) {
  return (
    <span
      className={["oui-blink", className].filter(Boolean).join(" ")}
      style={{ "--oui-blink-interval": `${interval}s` } as CSSProperties}
      {...props}
    >
      {children}
    </span>
  );
}
