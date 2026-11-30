import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisitorCounter, Blink, Panel, PanelHead, PanelFoot, Muted, Text, Sep } from "../src";

const meta = {
  title: "Novelty/Gadgets",
  component: VisitorCounter,
  parameters: {
    docs: {
      description: {
        component:
          "Small desk ornaments from the 2000s web. The count is a prop — the “live” increments were a CGI script and a reload button away.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Green: Story = {
  args: { count: 133700, digits: 8, tone: "green" },
};

export const Amber: Story = {
  name: "Amber odometer",
  args: { count: 42, digits: 6, tone: "amber" },
};

export const OnAPanel: Story = {
  name: "On a panel (the guestbook footer)",
  args: { count: 0 },
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <PanelHead title="Guestbook" />
        <div style={{ padding: 16 }}>
          <VisitorCounter count={2009263} digits={7} />
          <p className="oui-hint">
            <Muted>
              Counting since 2003 <Sep /> one visit per reload, as tradition demands.
            </Muted>
          </p>
        </div>
        <PanelFoot>
          <Text size="xs">
            Milestone at 2,010,000 — <Blink interval={0.8}>celebrate</Blink>
          </Text>
        </PanelFoot>
      </Panel>
    </div>
  ),
};
