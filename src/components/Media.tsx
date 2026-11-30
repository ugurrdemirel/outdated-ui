import type { ReactNode } from "react";
import { Text, Meta } from "./typography";

/**
 * The media object: thumbnail on the left, bold title and teaser text on
 * the right. Every news site, blog and portal of the era was built
 * almost entirely out of these.
 */
export function Media({
  leading,
  title,
  href,
  meta,
  children,
}: {
  /** Thumbnail slot — an {@link Image} or {@link Avatar}. */
  leading?: ReactNode;
  title?: ReactNode;
  /** Makes the title a link. */
  href?: string;
  /** Small muted line under the teaser — a date, an author. */
  meta?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="oui-media">
      {leading ? <div className="oui-media-leading">{leading}</div> : null}
      <div className="oui-media-body">
        {title ? (
          href ? (
            <a className="oui-media-title" href={href}>
              <Text size="md" bold>
                {title}
              </Text>
            </a>
          ) : (
            <span className="oui-media-title">
              <Text size="md" bold>
                {title}
              </Text>
            </span>
          )
        ) : null}
        <Text as="div" size="sm">
          {children}
        </Text>
        {meta ? (
          <Meta as="div" className="oui-media-meta">
            {meta}
          </Meta>
        ) : null}
      </div>
    </div>
  );
}
