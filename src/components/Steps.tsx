import type { HTMLAttributes, ReactNode } from "react";

/** One numbered wizard step. `state: "done"` shows a green check, `"current"` gets the bevel. */
export function Step({
  n,
  label,
  href,
  state,
}: {
  /** The 1-based step number, or a custom glyph. */
  n: ReactNode;
  label: ReactNode;
  href?: string;
  state?: "current" | "done";
}) {
  return (
    <li className={state ? `oui-step is-${state}` : "oui-step"}>
      <span className="oui-step-num" aria-hidden="true">
        {state === "done" ? "✓" : n}
      </span>
      {href ? <a href={href}>{label}</a> : <span>{label}</span>}
    </li>
  );
}

/** Numbered step navigation for multi-page forms, era-checkout style. */
export function Steps({
  children,
  ...props
}: HTMLAttributes<HTMLOListElement> & { children: ReactNode }) {
  return (
    <ol className="oui-steps" {...props}>
      {children}
    </ol>
  );
}
