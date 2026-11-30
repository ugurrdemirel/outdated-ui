import type { Meta as SBMeta, StoryObj } from "@storybook/react-vite";
import {
  NoRightClick,
  WelcomePopup,
  StatusScript,
  Panel,
  PanelHead,
  PanelFoot,
  Text,
  Meta,
  Muted,
  Sep,
  Mono,
  Avatar,
} from "../src";

const meta = {
  title: "Novelty/Pranks",
  parameters: {
    docs: {
      description: {
        component:
          "The three scripts every webmaster pasted from a GeoCities tutorial in 2001, with their dignity intact. All three are `\"use client\"` — alerts, context menus and status bars require a browser.",
      },
    },
  },
} satisfies SBMeta;

export default meta;
type Story = StoryObj<typeof meta>;

export const ProtectedGallery: Story = {
  name: "NoRightClick (protected gallery)",
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <NoRightClick message="These images are copyright © 2001. Please don't right-click!">
        <Panel>
          <PanelHead title="My photo album" note={<Meta>protected</Meta>} />
          <div style={{ padding: 16, display: "flex", gap: 12, alignItems: "center" }}>
            <Avatar name="Ada Lovelace" size="lg" />
            <Avatar name="Grace Hopper" size="lg" />
            <Avatar name="Alan Turing" size="lg" />
            <Text size="sm" muted>
              Try right-clicking them. Just try.
            </Text>
          </div>
        </Panel>
      </NoRightClick>
    </div>
  ),
};

export const SilentMode: Story = {
  name: "NoRightClick (silent — the polite one)",
  args: {},
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <NoRightClick silent>
        <Panel>
          <PanelHead title="Silent protection" />
          <div style={{ padding: 16 }}>
            <Text size="md">
              Right-click here: nothing opens, nothing shouts.
            </Text>
            <p className="oui-hint">
              <Muted>The era's understated `return false`.</Muted>
            </p>
          </div>
        </Panel>
      </NoRightClick>
    </div>
  ),
};

export const Greeting: Story = {
  name: "WelcomePopup (fires ~300ms after mount)",
  args: {},
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <PanelHead title="You are about to be greeted" />
        <div style={{ padding: 16, display: "grid", gap: 8 }}>
          <Text size="md">
            This story mounts a <Mono>&lt;WelcomePopup /&gt;</Mono> — in a moment
            an authentic <strong>alert()</strong> will greet you.
          </Text>
          <Text size="sm" muted>
            The alert blocks the page until you press OK, exactly as tradition
            demands. Then you are free to browse.
          </Text>
        </div>
        <PanelFoot>
          message: <Mono>"Welcome to my website!"</Mono> <Sep /> delay: <Mono>300ms</Mono>
        </PanelFoot>
      </Panel>
      <WelcomePopup message="Welcome to my website! Please sign the guestbook on your way out." />
    </div>
  ),
};

export const StatusBarTrick: Story = {
  name: "StatusScript (the hover trick)",
  args: {},
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <PanelHead title="Hover the links. Watch the bottom-left corner." />
        <div style={{ padding: 16, display: "grid", gap: 10, fontSize: 13 }}>
          <div>
            <StatusScript message="You are about to open: guestbook.cgi — signed 41 times this week">
              <a href="#">The guestbook</a>
            </StatusScript>
            <Sep />
            <StatusScript message="mailto:webmaster@acme.dev — he still reads these">
              <a href="#">Email the webmaster</a>
            </StatusScript>
            <Sep />
            <StatusScript message="Downloading webring.zip (2.1 MB) — est. 9 minutes at 33.6k">
              <a href="#">Join the webring</a>
            </StatusScript>
          </div>
          <Text size="sm" muted>
            `window.status` is still set, for historical accuracy — modern
            browsers ignore it, so the message appears in the fake status pill
            pinned to the bottom-left, where the real one used to live.
          </Text>
        </div>
      </Panel>
    </div>
  ),
};
