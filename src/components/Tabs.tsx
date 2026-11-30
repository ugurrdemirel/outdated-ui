import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { Text } from "./typography";

/** Primary navigation tabs. Wrap {@link Tab}s inside a plain `<ul>`. */
export function Tabs({
  label = "Primary",
  children,
  ...props
}: {
  /** Accessible label for the `<nav>`. */
  label?: string;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, "aria-label">) {
  return (
    <nav className="oui-tabs" aria-label={label} {...props}>
      <ul>{children}</ul>
    </nav>
  );
}

/**
 * A single tab. Pass `active` on the current page — the tab paints over
 * the chrome's bottom rule and continues into the page background
 * (the cPanel/phpBB merged-tab trick).
 */
export function Tab({
  href,
  active = false,
  children,
  ...props
}: {
  href: string;
  active?: boolean;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "aria-current">) {
  return (
    <li>
      <a
        href={href}
        className={active ? "oui-tab is-active" : "oui-tab"}
        aria-current={active ? "page" : undefined}
        {...props}
      >
        <Text size="sm" bold>
          {children}
        </Text>
      </a>
    </li>
  );
}
