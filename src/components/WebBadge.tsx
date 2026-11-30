import type { AnchorHTMLAttributes, ReactNode } from "react";

/**
 * The 88×31 web badge — pixel-cornered, black 1px border, gradient body.
 * Display them in rows of five like the footer of every fansite, ever.
 */
export function WebBadge({
  tone = "blue",
  href,
  title,
  children,
  ...props
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children"> & {
  tone?: "blue" | "gray" | "green" | "red" | "black";
  href?: string;
  children: ReactNode;
}) {
  const className = `oui-webbadge oui-webbadge--${tone}`;
  if (href) {
    return (
      <a href={href} className={className} title={title} {...props}>
        {children}
      </a>
    );
  }
  return (
    <span className={className} title={title} {...props}>
      {children}
    </span>
  );
}
