import type { Meta, StoryObj } from "@storybook/react-vite";
import { Marquee, NewsTicker, Blink, Panel, PanelHead, PanelFoot, Muted, Mono, Text, Sep } from "../src";

const meta = {
  title: "Novelty/Marquee",
  component: Marquee,
  parameters: {
    docs: {
      description: {
        component:
          "The house rule said “no animation except hover changes”. The era also had `<marquee>` and `<blink>`. History wins. All motion is CSS keyframes — these components still render on the server.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Classic: Story = {
  name: "Classic (left, looped)",
  args: {
    duration: 12,
    children: (
      <Text size="sm">
        Welcome to our website! · Now with RSS 2.0 support · Best viewed at
        1024×768 · Please sign our guestbook before you leave
      </Text>
    ),
  },
};

export const DirectionRight: Story = {
  name: "Direction · right",
  args: {
    direction: "right",
    duration: 18,
    children: (
      <Text size="sm" muted>
        This text travels the other way. The era never explained why.
      </Text>
    ),
  },
};

export const SlowAndFast: Story = {
  name: "Speed contrast",
  args: { children: null },
  render: () => (
    <div style={{ display: "grid", gap: 10, maxWidth: 720 }}>
      <Marquee duration={40}>
        <Text size="sm" muted>
          Slow — one traversal every 40 seconds, for announcements nobody reads.
        </Text>
      </Marquee>
      <Marquee duration={6}>
        <Text size="sm" bold>
          Fast — 6 seconds. The webmaster discovered scrollamount.
        </Text>
      </Marquee>
    </div>
  ),
};

export const PauseOnHover: Story = {
  name: "Pause on hover",
  args: {
    duration: 10,
    pauseOnHover: true,
    children: (
      <Text size="sm">Hover over me and time itself stops. Era marquees ran over your cursor.</Text>
    ),
  },
};

export const Ticker: Story = {
  name: "NewsTicker",
  args: { children: null },
  render: () => (
    <div style={{ maxWidth: 860 }}>
      <NewsTicker
        label="Breaking news"
        duration={36}
        items={[
          <>Webmaster adds second font to homepage, users amazed</>,
          <>Local forum reaches 3,000 posts, database holds</>,
          <>New account required: guestbook now behind a login</>,
          <>Flash intro shortened from 45 to 30 seconds after complaints</>,
          <>IT department confirms: it works on their machine</>,
        ]}
      />
    </div>
  ),
};

export const TickerStyled: Story = {
  name: "NewsTicker · custom label + mono items",
  args: { children: null },
  render: () => (
    <div style={{ maxWidth: 860 }}>
      <NewsTicker
        label="Deploy log"
        duration={30}
        items={[
          <Mono>v2.6.2 — rolled out at 09:41 UTC</Mono>,
          <Mono>v2.6.1 — hotfix, nobody noticed</Mono>,
          <Mono>v2.6.0 — 214 files changed, 2 tested</Mono>,
          <Mono>v2.5.9 — reverted v2.5.8</Mono>,
        ]}
      />
    </div>
  ),
};

export const BlinkDemo: Story = {
  name: "Blink",
  args: { children: null },
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <PanelHead title="Under construction" />
        <div style={{ padding: 16, fontSize: 13, display: "grid", gap: 10 }}>
          <Text>
            <Blink>*** NEW! ***</Blink> This page now supports frames.
          </Text>
          <Text>
            <Blink interval={0.4}>SALE</Blink> <Sep /> everything must go <Sep />{" "}
            <Muted>prices as marked</Muted>
          </Text>
          <Text size="sm" muted>
            The hard on/off is authentic — the era never faded anything.
          </Text>
        </div>
        <PanelFoot>
          Motion is disabled automatically for users who prefer reduced motion —
          the one concession to 2026.
        </PanelFoot>
      </Panel>
    </div>
  ),
};
