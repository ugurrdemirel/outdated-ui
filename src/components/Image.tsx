import type { ReactNode } from "react";
import { Meta } from "./typography";

/**
 * A framed image: 1px border, 3px white mat and a caption underneath —
 * how every screenshot and photo was presented in the era.
 */
export function Image({
  src,
  alt = "",
  caption,
  width,
  height,
  className,
}: {
  src: string;
  alt?: string;
  /** Small gray line under the frame. */
  caption?: ReactNode;
  width?: number;
  height?: number;
  className?: string;
}) {
  return (
    <figure
      className={["oui-photo", className].filter(Boolean).join(" ")}
      style={width ? { maxWidth: width } : undefined}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="oui-photo-img"
      />
      {caption ? (
        <figcaption className="oui-photo-caption">
          <Meta as="div">{caption}</Meta>
        </figcaption>
      ) : null}
    </figure>
  );
}
