import type { HTMLAttributes } from "react";
import { Container } from "./layout";

/** Gray app footer with a 1px top rule and tiny legal-ish links. */
export function AppFooter({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <footer
      className={["oui-app-footer", className].filter(Boolean).join(" ")}
      {...props}
    >
      <Container>{children}</Container>
    </footer>
  );
}
