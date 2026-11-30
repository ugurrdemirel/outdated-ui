import type { ReactNode } from "react";
import { Heading } from "./typography";

/** Page title row: bold 20px heading with a 1px white text-shadow, actions on the right. */
export function PageHead({
  title,
  actions,
}: {
  title: ReactNode;
  /** Right-hand side buttons (typically inside a `<div className="oui-page-actions">`). */
  actions?: ReactNode;
}) {
  return (
    <div className="oui-page-head">
      <Heading>{title}</Heading>
      {actions ? <div className="oui-page-actions">{actions}</div> : null}
    </div>
  );
}
