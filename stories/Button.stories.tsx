import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../src/components/Button";

const meta = {
  title: "Primitives/Button",
  component: Button,
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "Cancel" },
};

export const Primary: Story = {
  args: { variant: "primary", children: "+ New report" },
};

export const Danger: Story = {
  args: { variant: "danger", children: "Delete" },
};

export const AllVariants: Story = {
  name: "Row of variants",
  args: { children: "Default" },
  render: () => (
    <div style={{ display: "flex", gap: 6 }}>
      <Button>Default</Button>
      <Button variant="primary">Primary</Button>
      <Button variant="danger">Danger</Button>
      <Button disabled>Disabled</Button>
    </div>
  ),
};

export const AsLink: Story = {
  name: "As anchor",
  args: { href: "#", children: "View report" },
};

export const Block: Story = {
  name: "Block (login style)",
  args: { variant: "primary", block: true, children: "Log in" },
  parameters: { layout: "centered" },
};
