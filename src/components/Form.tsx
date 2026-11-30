import type {
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  FormHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { Text, Meta } from "./typography";

/** Vertical-stacked form (login-card style) inside a {@link Panel}: see also {@link Field}. */
export function Form({
  className,
  children,
  ...props
}: FormHTMLAttributes<HTMLFormElement>) {
  return (
    <form
      className={["oui-form", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </form>
  );
}

/**
 * One form row: bold right-aligned label on the left (150px), controls
 * and hint on the right. The most 2010 layout in the whole library.
 */
export function Field({
  label,
  htmlFor,
  hint,
  required = false,
  children,
}: {
  label: ReactNode;
  htmlFor: string;
  /** Small gray help text below the control. */
  hint?: ReactNode;
  /** Appends the era's red asterisk. */
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="oui-field">
      <label className="oui-field-label" htmlFor={htmlFor}>
        <Text size="sm" bold>
          {label}
          {required ? (
            <span className="oui-required" aria-hidden="true">
              *
            </span>
          ) : null}
        </Text>
      </label>
      <div className="oui-controls">
        {children}
        {hint ? (
          <Meta as="p" className="oui-hint">
            {hint}
          </Meta>
        ) : null}
      </div>
    </div>
  );
}

/** Checkbox row whose `<label>` wraps the input — the native-checkbox honesty special. */
export function CheckboxField({
  label,
  id,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: ReactNode }) {
  return (
    <div className="oui-field oui-field--checkbox">
      <label className="oui-field-label" htmlFor={id}>
        <input type="checkbox" id={id} {...props} />
        <Text size="sm">{label}</Text>
      </label>
    </div>
  );
}

/** Radio row, same layout as {@link CheckboxField}. Set the same `name` on a group. */
export function RadioField({
  label,
  id,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: ReactNode }) {
  return (
    <div className="oui-field oui-field--checkbox">
      <label className="oui-field-label" htmlFor={id}>
        <input type="radio" id={id} {...props} />
        <Text size="sm">{label}</Text>
      </label>
    </div>
  );
}

/** Inset-shadow text input. Uncontrolled by default; the era had no controlled inputs and neither do we, optionally. */
export function TextInput({
  className,
  block = true,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  /** Cap at 340px (default) or stretch to the full controls width. */
  block?: boolean;
}) {
  return (
    <input
      type={props.type ?? "text"}
      className={[
        "oui-input",
        block ? "oui-input--block" : "oui-input--wide",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

/** Native select, styled with the same inset shadow. */
export function Select({
  className,
  block = true,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { block?: boolean }) {
  return (
    <select
      className={[
        "oui-select",
        block ? "oui-input--block" : "oui-input--wide",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </select>
  );
}

/** Inset-shadow textarea. `block` caps at 340px, `wide` stretches full width. */
export function TextArea({
  className,
  wide = false,
  rows = 4,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & {
  /** Stretch to the full controls width (default caps at 340px). */
  wide?: boolean;
}) {
  return (
    <textarea
      rows={rows}
      className={["oui-textarea", wide ? "oui-textarea--wide" : "oui-textarea--block", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

/** Stacked field row for narrow forms (login cards, dialogs): bold label above a full-width control. */
export function FieldRow({
  label,
  htmlFor,
  children,
}: {
  label: ReactNode;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div className="oui-f-row">
      <label htmlFor={htmlFor}>
        <Text size="sm" bold>
          {label}
        </Text>
      </label>
      {children}
    </div>
  );
}

/** Gray action strip pinned to the bottom of a form panel. */
export function FormActions({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={["oui-form-actions", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
