import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { Text } from "./typography";

/**
 * The frameset, without the frames: full-viewport chrome with a banner
 * on top, a fixed menu column on the left, a scrolling main pane, and a
 * sunken status bar at the bottom — all separated by 1px rules.
 *
 * ```tsx
 * <AppFrame>
 *   <AppFrameBanner>…</AppFrameBanner>
 *   <AppFrameBody>
 *     <AppFrameMenu>…</AppFrameMenu>
 *     <AppFrameMain>…</AppFrameMain>
 *   </AppFrameBody>
 *   <StatusBar>Ready</StatusBar>
 * </AppFrame>
 * ```
 */
export function AppFrame({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={["oui-root", "oui-appframe", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

/** Top banner strip of an {@link AppFrame} — chrome gradient with a bottom rule. */
export function AppFrameBanner({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={["oui-appframe-banner", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

/** The row that holds the menu column and the main pane. */
export function AppFrameBody({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={["oui-appframe-body", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

/** The fixed-width left menu column. Fill it with {@link MenuLink}s. */
export function AppFrameMenu({
  label = "Section menu",
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <nav className="oui-appframe-menu" aria-label={label}>
      {children}
    </nav>
  );
}

/** The scrolling main pane of an {@link AppFrame}. */
export function AppFrameMain({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <main
      className={["oui-appframe-main", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </main>
  );
}

/** One row of an {@link AppFrameMenu}. `active` gets the pressed look. */
export function MenuLink({
  href = "#",
  active = false,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  active?: boolean;
}) {
  return (
    <a
      href={href}
      className={active ? "oui-menu-link is-active" : "oui-menu-link"}
      aria-current={active ? "page" : undefined}
      {...props}
    >
      {children}
    </a>
  );
}

/** The sunken gray strip at the bottom of the screen — Windows taught us this. */
export function StatusBar({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={["oui-statusbar", className].filter(Boolean).join(" ")}
      role="status"
      {...props}
    >
      <Text size="2xs">{children}</Text>
    </div>
  );
}
