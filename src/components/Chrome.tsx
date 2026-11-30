import type { HTMLAttributes, ReactNode } from "react";
import { Text } from "./typography";
import { Container } from "./layout";

/**
 * The application header: subtle vertical gradient, 1px bottom rule,
 * an inner white top-highlight (the bevel). Tabs sit inside it so the
 * active tab can paint over the rule and merge into the page.
 */
export function Chrome({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <header className={["oui-chrome", className].filter(Boolean).join(" ")} {...props}>
      <Container>{children}</Container>
    </header>
  );
}

/** The top row of the chrome: brand on the left, user nav on the right. */
export function ChromeTop({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={["oui-chrome-top", className].filter(Boolean).join(" ")} {...props}>
      {children}
    </div>
  );
}

/** The bold 15px product name link — the one place the era allowed display type. */
export function Brand({
  href = "/",
  icon,
  children,
  ...props
}: {
  href?: string;
  /** Small logo mark, typically an 18×18 inline SVG. */
  icon?: ReactNode;
  children: ReactNode;
} & HTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className="oui-brand" href={href} {...props}>
      {icon}
      <Text size="lg" bold>
        {children}
      </Text>
    </a>
  );
}

/** Small gray utility nav (signed-in email, log out, …), set in 12px meta type. */
export function UserNav({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={["oui-user-nav", className].filter(Boolean).join(" ")} {...props}>
      <Text size="sm" muted>
        {children}
      </Text>
    </div>
  );
}
