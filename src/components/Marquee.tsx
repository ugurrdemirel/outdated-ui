import { Fragment } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Text, Sep } from "./typography";

/**
 * The classic `<marquee>` — text scrolling across the page, forever.
 * CSS-driven, so it stays a Server Component; the era used a tag, we
 * use a keyframe. House rule "no animation" suspended by popular demand.
 */
export function Marquee({
  children,
  direction = "left",
  /** Seconds for one full traversal of the container. */
  duration = 15,
  /** Era marquees ran over your cursor. Ours can be told to behave. */
  pauseOnHover = false,
  className,
}: {
  children: ReactNode;
  direction?: "left" | "right";
  duration?: number;
  pauseOnHover?: boolean;
  className?: string;
}) {
  const classes = [
    "oui-marquee",
    direction === "right" ? "oui-marquee--right" : undefined,
    pauseOnHover ? "oui-marquee--hover" : undefined,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      style={{ "--oui-marquee-duration": `${duration}s` } as CSSProperties}
    >
      <div className="oui-marquee-track">{children}</div>
    </div>
  );
}

/**
 * The 2000s news ticker: a bold gradient label cell (CNN energy) and a
 * scrolling headline strip. Items are separated by era-standard bullets.
 * Built on {@link Marquee}, so it is still server-rendered.
 */
export function NewsTicker({
  label = "Breaking news",
  items,
  duration = 30,
  pauseOnHover = true,
}: {
  label?: ReactNode;
  items: ReactNode[];
  duration?: number;
  pauseOnHover?: boolean;
}) {
  return (
    <div className="oui-ticker">
      <span className="oui-ticker-label">
        <Text size="sm" bold>
          {label}
        </Text>
      </span>
      <div className="oui-ticker-area">
        <Marquee duration={duration} pauseOnHover={pauseOnHover}>
          {items.map((item, i) => (
            <Fragment key={i}>
              {i > 0 ? <Sep /> : null}
              {item}
            </Fragment>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
