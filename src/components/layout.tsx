import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

/** The fixed 960px content column. No wasted space, per the era. */
export function Container({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={["oui-container", className].filter(Boolean).join(" ")} {...props} />
  );
}

/** Main content area inside a {@link Container}. */
export function Main({
  className,
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <main className={["oui-main", className].filter(Boolean).join(" ")} {...props} />
  );
}

/** Screen-reader-only text, for `<caption>`s and the like. */
export function SrOnly({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={["oui-sr-only", className].filter(Boolean).join(" ")} {...props} />
  );
}

/** A row of equal content columns — the table-less layout of the era. Wrap {@link Column}s inside. */
export function Columns({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={["oui-columns", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

/** One column of a {@link Columns} row. `span` weights it against its siblings. */
export function Column({
  span = 1,
  className,
  style,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  /** Flex-grow weight — `2` makes this column twice as wide as its `span=1` siblings. */
  span?: number;
}) {
  return (
    <div
      className={["oui-col", className].filter(Boolean).join(" ")}
      style={{ flex: `${span} 1 0`, ...style }}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Fixed-width sidebar plus a fluid main column — the era's canonical
 * two-pane page. `side` puts the sidebar on the left or the right.
 */
export function SidebarLayout({
  sidebar,
  side = "right",
  width = 240,
  className,
  children,
}: {
  sidebar: ReactNode;
  side?: "left" | "right";
  /** Sidebar width in px. */
  width?: number;
  className?: string;
  children: ReactNode;
}) {
  const sidebarEl = (
    <div
      className="oui-sidebar"
      style={{ "--oui-sidebar-width": `${width}px` } as CSSProperties}
    >
      {sidebar}
    </div>
  );
  return (
    <div className={["oui-sidebar-layout", className].filter(Boolean).join(" ")}>
      {side === "left" ? sidebarEl : null}
      <div className="oui-sidebar-main">{children}</div>
      {side === "right" ? sidebarEl : null}
    </div>
  );
}

/** The era's favorite section divider. */
export function Rule({
  className,
  ...props
}: HTMLAttributes<HTMLHRElement>) {
  return (
    <hr
      className={["oui-rule", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
