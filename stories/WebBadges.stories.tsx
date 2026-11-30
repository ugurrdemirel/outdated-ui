import type { Meta, StoryObj } from "@storybook/react-vite";
import { WebBadge, Panel, PanelHead, PanelFoot, Muted } from "../src";

const meta = {
  title: "Novelty/WebBadges",
  component: WebBadge,
  parameters: {
    docs: {
      description: {
        component:
          "The 88×31 badge wall — pixel-cornered on purpose (the only 0 radius in the library, by law of the era). Display them in rows of five, in the footer of a fansite.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const BadgeWall: Story = {
  name: "The footer of a fansite, c. 2001",
  args: { children: null },
  render: () => (
    <div style={{ maxWidth: 520 }}>
      <Panel>
        <PanelHead title="This site is certified" />
        <div style={{ padding: 16, display: "flex", flexWrap: "wrap", gap: 6 }}>
          <WebBadge tone="blue" href="#">
            Best viewed
            <br />
            in Netscape 4.0
          </WebBadge>
          <WebBadge tone="gray" href="#">
            Made with
            <br />
            Notepad
          </WebBadge>
          <WebBadge tone="green" href="#">
            Best viewed
            <br />
            with any browser
          </WebBadge>
          <WebBadge tone="red" href="#">
            Under
            <br />
            construction
          </WebBadge>
          <WebBadge tone="black" href="#">
            Now CSS 1.0
            <br />
            compatible
          </WebBadge>
        </div>
        <PanelFoot>
          No GIFs were harmed — every badge is pure CSS. <Muted>The pixel corners are not a bug.</Muted>
        </PanelFoot>
      </Panel>
    </div>
  ),
};

export const SingleBadge: Story = {
  args: {
    tone: "blue",
    children: (
      <>
        Best viewed
        <br />
        in Netscape 4.0
      </>
    ),
  },
};

export const AsLink: Story = {
  name: "As link",
  args: {
    tone: "red",
    href: "#",
    title: "It has been under construction since 1998",
    children: (
      <>
        Under
        <br />
        construction
      </>
    ),
  },
};
