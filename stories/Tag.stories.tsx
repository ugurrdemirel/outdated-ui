import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tag } from "../src/components/Tag";
import { Badge } from "../src/components/Badge";
import { Sep } from "../src/components/typography";

const meta = {
  title: "Primitives/Tag",
  component: Tag,
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: "needs-review" } };
export const Blue: Story = { args: { tone: "blue", children: "beta" } };
export const Green: Story = { args: { tone: "green", children: "approved" } };
export const Red: Story = { args: { tone: "red", children: "blocked" } };

export const VersusBadge: Story = {
  name: "Tags vs. status badges",
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12 }}>
      <Badge tone="up">Up</Badge>
      <span>has a status dot —</span>
      <Tag tone="green">approved</Tag>
      <span>does not. Tags label, badges report.</span>
    </div>
  ),
};
