import type { Meta, StoryObj } from "@storybook/react-vite";
import { Steps, Step, Panel, PanelHead, Form, Field, TextInput, Select, FormActions, Button } from "../src";

const meta = {
  title: "Forms/Steps",
  component: Steps,
} satisfies Meta<typeof Steps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wizard: Story = {
  name: "Wizard with current step",
  args: { children: null },
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Steps>
        <Step n={1} label="Details" state="done" href="#" />
        <Step n={2} label="Members" state="current" />
        <Step n={3} label="Review" />
      </Steps>

      <Panel>
        <PanelHead title="Step 2 of 3 — Members" />
        <Form action="#" method="post">
          <Field label="Invite" htmlFor="st-email" hint="Comma-separate several addresses.">
            <TextInput id="st-email" name="emails" placeholder="ada@acme.dev, grace@acme.dev" />
          </Field>
          <Field label="Role" htmlFor="st-role">
            <Select id="st-role" name="role" defaultValue="editor">
              <option value="viewer">Viewer</option>
              <option value="editor">Editor</option>
              <option value="admin">Admin</option>
            </Select>
          </Field>
          <FormActions>
            <Button href="#">‹ Back</Button>
            <Button type="submit" variant="primary">
              Continue ›
            </Button>
          </FormActions>
        </Form>
      </Panel>
    </div>
  ),
};

export const AllStates: Story = {
  name: "Done / current / upcoming",
  args: { children: null },
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Steps>
        <Step n={1} label="Address" state="done" href="#" />
        <Step n={2} label="Payment" state="done" href="#" />
        <Step n={3} label="Confirm" state="current" />
        <Step n={4} label="Receipt" />
      </Steps>
    </div>
  ),
};
