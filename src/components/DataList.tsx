import type { ReactNode } from "react";

/** Key/value rows separated by 1px rules, zebra-tinted — the era settings page. Wrap in a {@link Panel}. */
export function DataList({ children }: { children: ReactNode }) {
  return <dl className="oui-dlist">{children}</dl>;
}

/** One row of a {@link DataList}: bold key at the left, value at the right. */
export function DataListRow({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="oui-dlist-row">
      <dt className="oui-dlist-key">{label}</dt>
      <dd className="oui-dlist-value">{children}</dd>
    </div>
  );
}
