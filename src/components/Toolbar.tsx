import type { FormHTMLAttributes, HTMLAttributes, InputHTMLAttributes, ReactNode } from "react";
import { Button } from "./Button";

/** Gray utility strip: filters on the left, actions on the right. Sits flush above a table inside a {@link Panel}. */
export function Toolbar({
  actions,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  /** Right-aligned slot — usually buttons or a result count. */
  actions?: ReactNode;
}) {
  return (
    <div className="oui-toolbar" {...props}>
      {children}
      {actions ? <div className="oui-toolbar-actions">{actions}</div> : null}
    </div>
  );
}

/**
 * Search box with an attached beveled button — era GET-form style:
 * uncontrolled, submits to `action` with a `q`-style param.
 */
export function SearchInput({
  action = "",
  method = "get",
  name = "q",
  placeholder = "Search…",
  buttonLabel = "Search",
  defaultValue,
  wide = false,
  ...props
}: Omit<FormHTMLAttributes<HTMLFormElement>, "children"> & {
  action?: string;
  method?: string;
  name?: string;
  placeholder?: string;
  buttonLabel?: string;
  defaultValue?: string;
  /** Stretch to the container's full width (sidebar and header duty). */
  wide?: boolean;
} & Pick<InputHTMLAttributes<HTMLInputElement>, "name" | "placeholder" | "defaultValue" | "aria-label">) {
  return (
    <form
      className={["oui-search", wide ? "oui-search--wide" : undefined]
        .filter(Boolean)
        .join(" ")}
      action={action}
      method={method}
      role="search"
      {...props}
    >
      <input
        type="text"
        className="oui-input"
        name={name}
        placeholder={placeholder}
        defaultValue={defaultValue}
        aria-label={typeof placeholder === "string" ? placeholder : "Search"}
      />
      <Button type="submit">{buttonLabel}</Button>
    </form>
  );
}
