import type { ReactNode } from "react";
import { Heading, Text } from "./typography";

/**
 * The homepage promo banner: soft blue tint, big headline, teaser text
 * and a row of calls to action on the right.
 */
export function Promo({
  title,
  actions,
  className,
  children,
}: {
  title: ReactNode;
  /** Usually two {@link Button}s. */
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={["oui-promo", className].filter(Boolean).join(" ")}
      {...(actions ? { "data-has-actions": "" } : {})}
    >
      <div className="oui-promo-body">
        <Heading className="oui-promo-heading">{title}</Heading>
        <Text as="div" size="sm">
          {children}
        </Text>
      </div>
      {actions ? <div className="oui-promo-actions">{actions}</div> : null}
    </div>
  );
}
