import { Fragment } from "react";
import type { ReactNode } from "react";
import { Text } from "./typography";

/** One crumb. Renders a link when `href` is set, plain text otherwise. */
export function Crumb({
  label,
  href,
}: {
  label: ReactNode;
  href?: string;
}) {
  if (href) return <a href={href}>{label}</a>;
  return <span>{label}</span>;
}

/**
 * Breadcrumb trail with automatic `/` separators, set in 12px meta type.
 *
 * ```tsx
 * <Breadcrumb items={[{ label: "Reports", href: "/" }, { label: "Quarterly summary" }]} />
 * ```
 */
export function Breadcrumb({
  items,
}: {
  items: { label: ReactNode; href?: string }[];
}) {
  return (
    <p className="oui-breadcrumb">
      <Text size="sm">
        {items.map((item, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <span className="oui-sep" aria-hidden="true">
                /
              </span>
            )}
            <Crumb {...item} />
          </Fragment>
        ))}
      </Text>
    </p>
  );
}
