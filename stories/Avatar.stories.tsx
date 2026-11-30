import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "../src/components/Avatar";

const meta = {
  title: "Primitives/Avatar",
  component: Avatar,
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = { args: { name: "Ugur K" } };

export const Sizes: Story = {
  args: { name: "Ada Lovelace" },
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <Avatar name="Ada Lovelace" size="sm" />
      <Avatar name="Ada Lovelace" />
      <Avatar name="Ada Lovelace" size="lg" />
    </div>
  ),
};

export const WithImage: Story = {
  name: "With image (data URI)",
  args: {
    name: "Grace Hopper",
    // a 48×48 gray-blue placeholder face, just to show the <img> path
    src:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' fill='%234f83c4'/%3E%3Ccircle cx='24' cy='18' r='9' fill='%23e9eef5'/%3E%3Cpath d='M8 48c2-10 9-14 16-14s14 4 16 14z' fill='%23e9eef5'/%3E%3C/svg%3E",
  },
};
