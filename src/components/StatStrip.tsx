import type { ReactNode } from "react";
import { Label, Figure, Text } from "./typography";

/** A row of boxed stats separated by 1px rules. Wrap {@link Stat}s inside. */
export function StatStrip({
  children,
}: {
  children: ReactNode;
}) {
  return <div className="oui-stats">{children}</div>;
}

/**
 * One boxed figure: a tiny uppercase {@link Label}, a 17px bold
 * {@link Figure} and an optional unit set in small muted type.
 */
export function Stat({
  label,
  value,
  unit,
}: {
  label: ReactNode;
  value: ReactNode;
  unit?: string;
}) {
  return (
    <div className="oui-stat">
      <Label className="oui-stat-label">{label}</Label>
      <Figure>
        {value}
        {unit ? (
          <Text size="xs" muted className="oui-stat-unit">
            {unit}
          </Text>
        ) : null}
      </Figure>
    </div>
  );
}
