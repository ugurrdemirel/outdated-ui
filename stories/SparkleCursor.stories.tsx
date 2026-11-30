import type { Meta, StoryObj } from "@storybook/react-vite";
import { SparkleCursor, Panel, PanelHead, Text, Muted } from "../src";

const meta = {
  title: "Novelty/SparkleCursor",
  component: SparkleCursor,
  parameters: {
    docs: {
      description: {
        component:
          "The cursor trail of legend. The library's first `\"use client\"` component — everything else in the box renders on the server, but a cursor needs a cursor. Move your mouse over the canvas; `prefers-reduced-motion` turns the trail off.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const MixedStars: Story = {
  name: "Mixed stars (default)",
  render: () => (
    <div>
      <Panel>
        <PanelHead title="Instructions, era-style" />
        <div style={{ padding: 16 }}>
          <Text size="md">Move your mouse around this page.</Text>
          <p className="oui-hint">
            <Muted>
              Works best on guestbooks, fansites and pages that autoplaced a MIDI
              file.
            </Muted>
          </p>
        </div>
      </Panel>
      <SparkleCursor />
    </div>
  ),
};

export const Hearts: Story = {
  name: "Hearts, single color",
  args: {
    character: "♥",
    colors: ["#e05555"],
    everyMs: 90,
  },
  render: () => (
    <div>
      <div style={{ padding: 16 }}>
        <Text size="md">♥ follows your cursor. The guestbook will remember this.</Text>
      </div>
      <SparkleCursor character="♥" colors={["#e05555"]} everyMs={90} />
    </div>
  ),
};
