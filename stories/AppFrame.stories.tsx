import type { Meta as SBMeta, StoryObj } from "@storybook/react-vite";
import {
  AppFrame,
  AppFrameBanner,
  AppFrameBody,
  AppFrameMenu,
  AppFrameMain,
  MenuLink,
  StatusBar,
  Brand,
  UserNav,
  Panel,
  PanelHead,
  PanelFoot,
  Button,
  Marquee,
  NewsTicker,
  Blink,
  VisitorCounter,
  SparkleCursor,
  Text,
  Meta,
  Sep,
  Mono,
} from "../src";

const meta = {
  title: "Layout/AppFrame",
  component: AppFrame,
  parameters: {
    docs: {
      description: {
        component:
          "The frameset, without the frames: banner, fixed left menu, scrolling main pane, sunken status bar — 1px rules everywhere, full-viewport height.",
      },
    },
  },
} satisfies SBMeta;

export default meta;
type Story = StoryObj<typeof meta>;

const mark = (
  <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
    <defs>
      <linearGradient id="oui-appframe-mark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4f83c4" />
        <stop offset="1" stopColor="#2f5c96" />
      </linearGradient>
    </defs>
    <rect width="16" height="16" rx="3" fill="url(#oui-appframe-mark)" />
    <rect x="3.5" y="7.2" width="9" height="1.6" rx="0.8" fill="#ffffff" />
    <circle cx="8" cy="4.6" r="1.2" fill="#ffffff" />
  </svg>
);

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <AppFrame>
      <AppFrameBanner>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Brand href="#" icon={mark}>
            Acme, Inc.
          </Brand>
          <UserNav>
            <span className="oui-mono">ugur@acme.dev</span>
            <Sep />
            <a href="#">Log out</a>
          </UserNav>
        </div>
      </AppFrameBanner>
      <AppFrameBody>
        <AppFrameMenu>
          <MenuLink active>Home</MenuLink>
          <MenuLink>Documents</MenuLink>
          <MenuLink>Members</MenuLink>
          <MenuLink>Reports</MenuLink>
          <MenuLink>Settings</MenuLink>
        </AppFrameMenu>
        <AppFrameMain>{children}</AppFrameMain>
      </AppFrameBody>
      <StatusBar>
        Ready <Sep /> zone: EU-West <Sep /> <Blink interval={1.2}>● online</Blink>
      </StatusBar>
    </AppFrame>
  );
}

export const EmptyFrame: Story = {
  name: "Bare frame",
  args: { children: null },
  render: () => (
    <Frame>
      <Text size="md">The main pane scrolls; the menu and status bar stay put.</Text>
    </Frame>
  ),
};

/** Everything the library has, on one screen. The finale. */
export const TheWorks: Story = {
  name: "★ The works — full retro desktop",
  render: () => (
    <div>
      <Frame>
        <Panel>
          <PanelHead title="Welcome to the Acme intranet" note={<Meta>est. 2004</Meta>} />
          <div style={{ padding: 16, display: "grid", gap: 12 }}>
            <Marquee duration={20}>
              <Text size="sm">
                Welcome, <strong>ugur</strong>! You have <strong>3</strong> new
                messages · The cafeteria menu is posted · IT asks that you stop
                printing your emails
              </Text>
            </Marquee>

            <NewsTicker
              label="Breaking news"
              duration={40}
              items={[
                <>Intranet v2.6 deployed — the “new” look took two years</>,
                <>Server room temperature: a brisk 18°C</>,
                <>Nobody knows what the fax machine is for, investigation ongoing</>,
              ]}
            />

            <div>
              <VisitorCounter count={2009263} digits={7} />
            </div>

            <Text size="sm">
              <Blink>*** NEW FEATURE ***</Blink> This page now loads in under 40
              seconds on dial-up.
            </Text>
          </div>
          <PanelFoot>
            Best viewed at 1024×768 <Sep /> requires Internet Explorer 6 or newer
            <Sep /> cookies enabled
          </PanelFoot>
        </Panel>

        <div style={{ display: "flex", gap: 8 }}>
          <Button variant="primary" href="#">
            Check messages
          </Button>
          <Button href="#">Print this page</Button>
        </div>
      </Frame>
      <SparkleCursor />
    </div>
  ),
};
