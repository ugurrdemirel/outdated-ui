import type { HTMLAttributes } from "react";

/**
 * Era star rating: whole stars only — the era had no half-stars and no
 * mercy. `count` renders the muted reviewer count beside the stars.
 */
export function Rating({
  value,
  max = 5,
  count,
  className,
}: {
  value: number;
  max?: number;
  count?: number;
  className?: string;
}) {
  const full = Math.max(0, Math.min(max, Math.round(value)));
  const stars = Array.from({ length: max }, (_, i) => (i < full ? "★" : "☆")).join("");
  return (
    <span
      className={["oui-rating", className].filter(Boolean).join(" ")}
      aria-label={
        count != null
          ? `Rated ${value} out of ${max} by ${count} reviewers`
          : `Rated ${value} out of ${max}`
      }
    >
      <span className="oui-rating-stars" aria-hidden="true">
        {stars}
      </span>
      {count != null ? <span className="oui-rating-count">({count})</span> : null}
    </span>
  );
}
