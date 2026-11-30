import type { ReactNode } from "react";
import { Text } from "./typography";

/** Centered gray "nothing here yet" block, used inside a {@link Panel}. */
export function EmptyState({
  title,
  action,
  children,
}: {
  title?: ReactNode;
  /** Usually a single {@link Button}. */
  action?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="oui-empty">
      {title ? (
        <Text as="strong" size="md" bold className="oui-empty-title">
          {title}
        </Text>
      ) : null}
      {children ? <Text size="sm">{children}</Text> : null}
      {action ? <div>{action}</div> : null}
    </div>
  );
}
