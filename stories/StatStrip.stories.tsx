import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatStrip, Stat } from "../src/components/StatStrip";

const meta = {
  title: "Data/StatStrip",
  component: StatStrip,
} satisfies Meta<typeof StatStrip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const QuarterStats: Story = {
  args: {
    children: null,
  },
  render: () => (
    <div style={{ maxWidth: 960 }}>
      <StatStrip>
        <Stat label="Revenue (30d)" value="$12,480" />
        <Stat label="Orders" value="1,204" />
        <Stat label="Refunds" value="23" />
        <Stat label="Conversion" value="3.4" unit="%" />
      </StatStrip>
    </div>
  ),
};
