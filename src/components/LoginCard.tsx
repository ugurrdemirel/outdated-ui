import type { ReactNode } from "react";
import { Panel, PanelFoot } from "./Panel";
import { Form } from "./Form";

/**
 * The centered sign-in card: 360px panel, gradient head with the mark,
 * stacked fields, gray footer link strip.
 */
export function LoginCard({
  title,
  icon,
  footer,
  children,
}: {
  title: ReactNode;
  /** Small logo mark, typically an 18×18 inline SVG. */
  icon?: ReactNode;
  /** Gray strip under the form — "Forgot your password?" lives here. */
  footer?: ReactNode;
  /** Form fields, typically {@link FieldRow}s and a block button. */
  children: ReactNode;
}) {
  return (
    <div className="oui-login-wrap">
      <Panel className="oui-login-card">
        <div className="oui-login-head">
          {icon}
          <strong>{title}</strong>
        </div>
        <Form>{children}</Form>
        {footer ? <PanelFoot className="oui-login-foot">{footer}</PanelFoot> : null}
      </Panel>
    </div>
  );
}
