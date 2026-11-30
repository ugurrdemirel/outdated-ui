import type { Meta, StoryObj } from "@storybook/react-vite";
import { Panel, EmptyState, Button, Muted } from "../src";

const meta = {
  title: "Feedback/EmptyState",
  component: EmptyState,
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NoItems: Story = {
  name: "No items yet",
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <EmptyState
          title="No invoices yet"
          action={
            <Button variant="primary" href="#">
              + New invoice
            </Button>
          }
        >
          Invoices you create will appear here, with their payment status.
        </EmptyState>
      </Panel>
    </div>
  ),
};

export const NoSearchResults: Story = {
  name: "No search results",
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <EmptyState title="Nothing matches “q4”">
          Try a different term, or <a href="#">clear the filters</a>.
        </EmptyState>
      </Panel>
    </div>
  ),
};

export const Bare: Story = {
  name: "Without panel",
  args: {
    title: "Nothing here",
    children: <Muted>This space intentionally left gray.</Muted>,
  },
};
