import type { HTMLAttributes, ReactNode } from "react";
import { Title, Meta } from "./typography";

/** White card with a 1px border, 4px radius and a 1px drop shadow. The workhorse. */
export function Panel({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <section
      className={["oui-panel", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </section>
  );
}

/**
 * Gradient header strip of a {@link Panel}. The `title` renders through
 * the {@link Title} typography primitive; `note` sits on the right
 * (a legend, a muted hint, …) via {@link Meta}.
 */
export function PanelHead({
  title,
  note,
}: {
  title: ReactNode;
  note?: ReactNode;
}) {
  return (
    <div className="oui-panel-head">
      <Title>{title}</Title>
      {note ? <Meta as="div" className="oui-panel-head-note">{note}</Meta> : null}
    </div>
  );
}

/** Gray summary strip at the bottom of a {@link Panel}, set in {@link Meta} type. */
export function PanelFoot({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={["oui-panel-foot", className].filter(Boolean).join(" ")}
      {...props}
    >
      <Meta as="div">{children}</Meta>
    </div>
  );
}
