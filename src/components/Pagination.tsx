import { Fragment } from "react";
import type { ReactNode } from "react";

/**
 * Link-based pagination — the era never had JS paging buttons.
 * Provide `href` to render page links; the current page is a beveled
 * block, not a link. Pass an optional `summary` ("1–20 of 183").
 */
export function Pagination({
  page,
  pageCount,
  href,
  summary,
  previousLabel = "‹ Previous",
  nextLabel = "Next ›",
  ariaLabel = "Pagination",
}: {
  /** Current page, 1-based. */
  page: number;
  pageCount: number;
  /** Builds the link for a page number. */
  href: (page: number) => string;
  /** e.g. "41–60 of 183" — shown at the end. */
  summary?: string;
  previousLabel?: string;
  nextLabel?: string;
  ariaLabel?: string;
}) {
  const items: ReactNode[] = [];
  const window = [page - 1, page, page + 1].filter((p) => p >= 1 && p <= pageCount);
  const unique = Array.from(new Set([1, ...window, pageCount])).sort((a, b) => a - b);

  unique.forEach((p, i) => {
    if (i > 0) {
      const gap = p - unique[i - 1];
      if (gap > 1) {
        items.push(
          <span key={`gap-${p}`} className="oui-pagination-gap" aria-hidden="true">
            …
          </span>,
        );
      }
    }
    items.push(
      p === page ? (
        <span key={p} className="is-current" aria-current="page">
          {p}
        </span>
      ) : (
        <a key={p} href={href(p)}>
          {p}
        </a>
      ),
    );
  });

  return (
    <nav className="oui-pagination" aria-label={ariaLabel}>
      {page > 1 ? (
        <a href={href(page - 1)} rel="prev">
          {previousLabel}
        </a>
      ) : (
        <span className="is-disabled">{previousLabel}</span>
      )}
      {items}
      {page < pageCount ? (
        <a href={href(page + 1)} rel="next">
          {nextLabel}
        </a>
      ) : (
        <span className="is-disabled">{nextLabel}</span>
      )}
      {summary ? <span className="oui-pagination-summary">{summary}</span> : null}
    </nav>
  );
}
