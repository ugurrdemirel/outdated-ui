import type { Meta, StoryObj, Decorator } from "@storybook/react-vite";
import { Pagination } from "../src";

const meta = {
  title: "Forms/Pagination",
  component: Pagination,
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

const wrap: Decorator = (Story) => <div style={{ maxWidth: 860, padding: 8 }}>{Story()}</div>;

export const FirstPage: Story = {
  args: {
    page: 1,
    pageCount: 9,
    href: (p) => `?page=${p}`,
  },
  decorators: [wrap],
};

export const MiddlePage: Story = {
  name: "Middle page",
  args: {
    page: 4,
    pageCount: 9,
    href: (p) => `?page=${p}`,
  },
  decorators: [wrap],
};

export const WithSummary: Story = {
  name: "Middle page with summary",
  args: {
    page: 4,
    pageCount: 9,
    summary: "61–80 of 174",
    href: (p) => `?page=${p}`,
  },
  decorators: [wrap],
};

export const LastPage: Story = {
  args: {
    page: 9,
    pageCount: 9,
    href: (p) => `?page=${p}`,
  },
  decorators: [wrap],
};

export const FewPages: Story = {
  name: "Only a few pages",
  args: {
    page: 2,
    pageCount: 3,
    href: (p) => `?page=${p}`,
  },
  decorators: [wrap],
};
