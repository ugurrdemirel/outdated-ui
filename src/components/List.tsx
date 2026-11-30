import type { ReactNode } from "react";

/** Simple link/action rows separated by 1px rules with a light hover tint. */
export function List({ children }: { children: ReactNode }) {
  return <ul className="oui-list">{children}</ul>;
}

/** One row of a {@link List}: optional `leading` (avatar/icon), main content, `trailing` meta. */
export function ListItem({
  leading,
  trailing,
  children,
}: {
  leading?: ReactNode;
  trailing?: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="oui-list-item">
      {leading}
      <div className="oui-list-main">{children}</div>
      {trailing ? <div className="oui-list-trailing">{trailing}</div> : null}
    </li>
  );
}
