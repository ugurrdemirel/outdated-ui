import type { ReactNode } from "react";
import { Text, Meta } from "./typography";

/** A customer quote — 15px italic with a 3px rule and a muted attribution line. */
export function Quote({
  children,
  attribution,
}: {
  children: ReactNode;
  /** e.g. "— Ines K., customer since 2011" */
  attribution?: ReactNode;
}) {
  return (
    <blockquote className="oui-quote">
      <Text as="p" size="lg" italic className="oui-quote-text">
        {children}
      </Text>
      {attribution ? (
        <footer className="oui-quote-attribution">
          <Meta>{attribution}</Meta>
        </footer>
      ) : null}
    </blockquote>
  );
}
