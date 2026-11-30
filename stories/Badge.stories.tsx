import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../src/components/Badge";

const meta = {
  title: "Primitives/Badge",
  component: Badge,
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Up: Story = { args: { tone: "up", children: "Up" } };
export const Down: Story = { args: { tone: "down", children: "Down" } };
export const Paused: Story = { args: { tone: "paused", children: "Paused" } };
export const Draft: Story = { args: { tone: "draft", children: "Draft" } };
export const Public: Story = { args: { tone: "public", children: "Public" } };
