import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Panel, PanelHead, PanelFoot } from "../src/components/Panel";
import {
  Form,
  Field,
  FieldRow,
  CheckboxField,
  RadioField,
  TextInput,
  TextArea,
  Select,
  FormActions,
} from "../src/components/Form";
import { Button } from "../src/components/Button";

const meta = {
  title: "Forms/Form",
  component: Form,
  parameters: {
    docs: {
      description: {
        component:
          "Library form components are uncontrolled and hook-free — they render fine as Server Components. This story itself is the *client component* (see the source: the advanced-options toggle lives at the app boundary, not in the library).",
      },
    },
  },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A settings form with the period-typical right-aligned label column. */
export const ProjectSettings: Story = {
  name: "Project settings (right-aligned labels)",
  args: {},
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <PanelHead title="General settings" />
        <Form action="#" method="post">
          <Field label="Name" htmlFor="f-name" required>
            <TextInput id="f-name" name="name" placeholder="e.g. Intranet" />
          </Field>

          <Field
            label="Slug"
            htmlFor="f-slug"
            hint="Lowercase letters, numbers and dashes — becomes part of the URL."
          >
            <TextInput id="f-slug" name="slug" placeholder="intranet" />
          </Field>

          <Field label="Description" htmlFor="f-desc" hint="Shown on the project's home page. Markdown is not supported.">
            <TextArea id="f-desc" name="description" placeholder="What is this project for?" />
          </Field>

          <Field label="Visibility" htmlFor="f-visibility">
            <Select id="f-visibility" name="visibility" defaultValue="private">
              <option value="private">Private — members only</option>
              <option value="org">Organization — anyone signed in</option>
              <option value="public">Public — anyone with the link</option>
            </Select>
          </Field>

          <Field label="Default role" htmlFor="f-role-viewer">
            <div>
              <RadioField id="f-role-viewer" name="role" value="viewer" defaultChecked label="Viewer — read only" />
              <RadioField id="f-role-editor" name="role" value="editor" label="Editor — can change content" />
              <RadioField id="f-role-admin" name="role" value="admin" label="Admin — full access" />
            </div>
          </Field>

          <CheckboxField
            id="f-notify"
            name="notify"
            value="email"
            label="Email me when someone leaves a comment"
          />

          <FormActions>
            <Button type="submit" variant="primary">
              Save changes
            </Button>
            <Button href="#">Cancel</Button>
          </FormActions>
        </Form>
      </Panel>
    </div>
  ),
};

/**
 * The client-boundary pattern: the library renders the fields; the
 * application owns the state that shows or hides them.
 */
export const WithClientToggle: Story = {
  name: "Advanced options (client toggle)",
  args: {},
  render: () => {
    const [advanced, setAdvanced] = useState(false);

    return (
      <div style={{ maxWidth: 720 }}>
        <Panel>
          <PanelHead title="Create backup" />
          <Form action="#" method="post">
            <Field label="Name" htmlFor="f-bak-name" required>
              <TextInput id="f-bak-name" name="name" placeholder="e.g. nightly-intranet" />
            </Field>

            <Field label="Schedule" htmlFor="f-bak-schedule">
              <Select id="f-bak-schedule" name="schedule" defaultValue="daily">
                <option value="hourly">Hourly</option>
                <option value="daily">Daily at 02:00 UTC</option>
                <option value="weekly">Weekly on Sunday</option>
              </Select>
            </Field>

            <CheckboxField
              id="f-bak-advanced"
              checked={advanced}
              onChange={(e) => setAdvanced(e.target.checked)}
              label="Show advanced options"
            />

            {advanced && (
              <>
                <Field
                  label="Retention"
                  htmlFor="f-bak-retention"
                  hint="How long finished archives are kept before deletion."
                >
                  <Select id="f-bak-retention" name="retention" defaultValue="30">
                    <option value="7">7 days</option>
                    <option value="30">30 days</option>
                    <option value="90">90 days</option>
                  </Select>
                </Field>
                <Field
                  label="Excludes"
                  htmlFor="f-bak-excludes"
                  hint="One path per line. Paths are relative to the project root."
                >
                  <TextArea
                    id="f-bak-excludes"
                    name="excludes"
                    wide
                    rows={3}
                    placeholder={"node_modules/\n*.log"}
                  />
                </Field>
              </>
            )}

            <FormActions>
              <Button type="submit" variant="primary">
                Create backup
              </Button>
              <Button href="#">Cancel</Button>
            </FormActions>
          </Form>
        </Panel>
      </div>
    );
  },
};

/** Stacked rows for narrow contexts — the login-card style. */
export const StackedRows: Story = {
  name: "Stacked rows (FieldRow)",
  args: {},
  render: () => (
    <div style={{ width: 360 }}>
      <Panel>
        <PanelHead title="Change password" />
        <Form action="#" method="post">
          <FieldRow label="Current password" htmlFor="f-cp-current">
            <TextInput id="f-cp-current" name="current" type="password" autoComplete="current-password" />
          </FieldRow>
          <FieldRow label="New password" htmlFor="f-cp-new">
            <TextInput id="f-cp-new" name="new" type="password" autoComplete="new-password" />
          </FieldRow>
          <FieldRow label="Confirm" htmlFor="f-cp-confirm">
            <TextInput id="f-cp-confirm" name="confirm" type="password" autoComplete="new-password" />
          </FieldRow>
          <FormActions>
            <Button type="submit" variant="primary">
              Update password
            </Button>
          </FormActions>
        </Form>
        <PanelFoot>
          Use at least 8 characters — the era's advice, not ours.
        </PanelFoot>
      </Panel>
    </div>
  ),
};
