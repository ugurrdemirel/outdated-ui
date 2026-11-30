import type { HTMLAttributes } from "react";

/**
 * The era's most honest UI element: an empty box that says
 * "Advertisement". Every portal, forum and fansite had at least three.
 */
export function AdSlot({
  label = "Advertisement",
  size = "300×250",
  height = 250,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  label?: string;
  /** The nominated size, shown in tiny mono. */
  size?: string;
  height?: number;
}) {
  return (
    <div
      className={["oui-adslot", className].filter(Boolean).join(" ")}
      style={{ height }}
      aria-label="Advertisement"
      {...props}
    >
      <span className="oui-adslot-label">{label}</span>
      <span className="oui-adslot-size">{size}</span>
    </div>
  );
}
