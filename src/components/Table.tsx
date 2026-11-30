import type { HTMLAttributes, ReactNode, TdHTMLAttributes, ThHTMLAttributes, TableHTMLAttributes } from "react";

/** Horizontal scroll container around a {@link Table} (below 768px the table scrolls). */
export function TableWrap({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={["oui-table-wrap", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

/** The dense data table: 12px type, gradient header row, 1px row separators. */
export function Table({
  className,
  striped = false,
  children,
  ...props
}: TableHTMLAttributes<HTMLTableElement> & {
  /** Zebra striping — the other era favorite. */
  striped?: boolean;
}) {
  return (
    <table
      className={["oui-table", striped ? "oui-table--zebra" : undefined, className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </table>
  );
}

/** Sortable column header: a plain link — sorting was a GET param, not JS. */
export function ThSort({
  label,
  href,
  active = false,
  direction = "asc",
}: {
  label: ReactNode;
  href: string;
  /** Whether this column is the one currently sorted. */
  active?: boolean;
  direction?: "asc" | "desc";
}) {
  return (
    <th
      scope="col"
      className={active ? "oui-th-sort is-sorted" : "oui-th-sort"}
      aria-sort={active ? (direction === "asc" ? "ascending" : "descending") : undefined}
    >
      <a href={href}>
        {label}
        {active ? (
          <span className="oui-sort-arrow" aria-hidden="true">
            {direction === "asc" ? "▲" : "▼"}
          </span>
        ) : null}
      </a>
    </th>
  );
}

/** Table header row. */
export function THead({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={className}
      {...props}
    >
      {children}
    </thead>
  );
}

/** Table body. Rows that report a failure may set `tone="down"` for the faint red tint. */
export function TBody({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tbody className={className} {...props}>
      {children}
    </tbody>
  );
}

/** Summary strip — the era-favorite `tfoot`. */
export function TFoot({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tfoot className={className} {...props}>
      {children}
    </tfoot>
  );
}

/** A row. `tone="down"` gives failing rows the period-typical faint red tint. */
export function Tr({
  tone,
  className,
  children,
  ...props
}: HTMLAttributes<HTMLTableRowElement> & {
  tone?: "down";
}) {
  return (
    <tr
      className={[tone === "down" ? "is-down" : undefined, className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </tr>
  );
}

/** Column header. `scope="col"` is set for you. */
export function Th({
  className,
  children,
  ...props
}: ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      scope="col"
      className={className}
      {...props}
    >
      {children}
    </th>
  );
}

/** Data cell. */
export function Td({
  className,
  children,
  ...props
}: TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td className={className} {...props}>
      {children}
    </td>
  );
}

/** Bold table-cell link (a client name, say). */
export function NameLink({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <a
      className={["oui-name-link", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </a>
  );
}

/** Brick-red destructive link — one click, no confirmation, period-typical. */
export function DangerLink({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <a
      className={["oui-link-danger", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </a>
  );
}
