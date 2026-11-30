import type { HTMLAttributes } from "react";

/**
 * Typography primitives — the era's full type scale, expressed once:
 *
 * | Level | Size | Used for |
 * | ----- | ---- | -------- |
 * | `2xl` | 20px | page headings |
 * | `xl`  | 17px | figures / stat values |
 * | `lg`  | 15px | brand |
 * | `md`  | 13px | body |
 * | `sm`  | 12px | dense tables, labels, notices |
 * | `xs`  | 11px | meta, hints, mono |
 * | `2xs` | 10px | tiny uppercase labels, chart axes |
 *
 * Size classes set font-size only — line-height and color keep coming
 * from the surrounding component, exactly like the era's CSS.
 */

export type TextSize = "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

type TextAs = "span" | "p" | "div" | "strong" | "em" | "small";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** Font-size level of the era scale. */
  size?: TextSize;
  /** Bold — the era had exactly two weights. */
  bold?: boolean;
  /** Italic — for quotes and whispered asides. */
  italic?: boolean;
  /** Gray `#767676` tone. */
  muted?: boolean;
  /** Element to render; defaults to `<span>`. */
  as?: TextAs;
}

function textClasses({
  size = "md",
  bold,
  italic,
  muted,
  className,
}: Omit<TextProps, "children" | "as">) {
  return [
    `oui-t-${size}`,
    bold ? "oui-t-bold" : undefined,
    italic ? "oui-t-italic" : undefined,
    muted ? "oui-t-muted" : undefined,
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

/** Inline text at a point on the era scale. */
export function Text({
  as = "span",
  size = "md",
  bold = false,
  italic = false,
  muted = false,
  className,
  children,
  ...props
}: TextProps) {
  const Tag = as;
  return (
    <Tag className={textClasses({ size, bold, italic, muted, className })} {...props}>
      {children}
    </Tag>
  );
}

/** The 20px page heading: bold, tight tracking, 1px white text-shadow. Renders an `<h1>`. */
export function Heading({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h1 className={["oui-heading", className].filter(Boolean).join(" ")} {...props}>
      {children}
    </h1>
  );
}

/** The 12px bold section heading inside panels and boxes. Renders an `<h2>` by default. */
export function Title({
  as = "h2",
  className,
  children,
  ...props
}: HTMLAttributes<HTMLHeadingElement> & { as?: "h2" | "h3" | "h4" }) {
  const Tag = as;
  return (
    <Tag className={["oui-title", className].filter(Boolean).join(" ")} {...props}>
      {children}
    </Tag>
  );
}

/** Tiny bold uppercase label with wide tracking — stat labels, era-form legends. */
export function Label({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={["oui-label", className].filter(Boolean).join(" ")} {...props}>
      {children}
    </span>
  );
}

/** The 17px bold figure — stat values and other big numbers. */
export function Figure({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={["oui-figure", className].filter(Boolean).join(" ")} {...props}>
      {children}
    </span>
  );
}

/** 11px gray meta text — panel-head notes, hints, footer lines. */
export function Meta({
  as = "span",
  className,
  children,
  ...props
}: Omit<TextProps, "size" | "muted"> & { as?: TextAs }) {
  return (
    <Text as={as} size="xs" muted className={className} {...props}>
      {children}
    </Text>
  );
}

/** Small monospace text — URLs, hosts, timestamps. */
export function Mono({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={["oui-mono", className].filter(Boolean).join(" ")} {...props} />
  );
}

/** De-emphasized gray text. */
export function Muted({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={["oui-muted", className].filter(Boolean).join(" ")} {...props} />
  );
}

/**
 * The era's favorite separator: a middle dot between inline actions
 * or meta items. Hidden from assistive tech.
 */
export function Sep({
  children = "·",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { children?: React.ReactNode }) {
  return (
    <span className="oui-sep" aria-hidden="true" {...props}>
      {children}
    </span>
  );
}
