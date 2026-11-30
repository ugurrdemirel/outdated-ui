import type { ReactNode } from "react";

/**
 * Beveled-track progress bar. Fill is a green gradient by default,
 * blue for neutral/informational progress.
 */
export function ProgressBar({
  value,
  max = 100,
  tone = "green",
  label,
  meta,
}: {
  value: number;
  max?: number;
  tone?: "green" | "blue";
  /** Accessible name for the progressbar. */
  label?: string;
  /** Small gray caption under the bar, e.g. "62 of 100 files". */
  meta?: ReactNode;
}) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div>
      <div
        className={["oui-progress", tone === "blue" ? "oui-progress--blue" : undefined]
          .filter(Boolean)
          .join(" ")}
        role="progressbar"
        aria-valuenow={Math.round((value / max) * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div className="oui-progress-fill" style={{ width: `${pct}%` }} />
      </div>
      {meta ? <div className="oui-progress-meta">{meta}</div> : null}
    </div>
  );
}
