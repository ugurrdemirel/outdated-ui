import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type ButtonVariant = "default" | "primary" | "danger";

function buttonClasses(variant: ButtonVariant, block: boolean) {
  const base = ["oui-btn"];
  if (variant === "primary") base.push("oui-btn--primary");
  if (variant === "danger") base.push("oui-btn--danger");
  if (block) base.push("oui-btn--block");
  return base.join(" ");
}

type CommonProps = {
  /** `primary` for the blue gradient action, `danger` for delete-style actions. */
  variant?: ButtonVariant;
  /** Full-width button (login form style). */
  block?: boolean;
  children: ReactNode;
};

type ButtonAsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;

type ButtonAsLink = CommonProps & {
  /** Rendering as an `<a>` is the era-typical way to "navigate with a button look". */
  href: string;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

type Props = CommonProps &
  (ButtonHTMLAttributes<HTMLButtonElement> | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>));

/**
 * Beveled two-stop-gradient button: 1px border, inset white highlight,
 * 1px drop shadow. Pressed state flattens and inverts. Provide `href`
 * to render as an anchor instead of a `<button>`.
 */
export function Button({
  variant = "default",
  block = false,
  className,
  children,
  ...props
}: Props) {
  const classes = buttonClasses(variant, block);
  const { href, type, ...rest } = props as ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: string;
  };

  if (typeof href === "string") {
    return (
      <a
        href={href}
        className={[classes, className].filter(Boolean).join(" ")}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type ?? "button"}
      className={[classes, className].filter(Boolean).join(" ")}
      {...rest}
    >
      {children}
    </button>
  );
}
