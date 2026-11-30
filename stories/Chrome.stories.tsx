import type { Meta, StoryObj } from "@storybook/react-vite";
import { Chrome, ChromeTop, Brand, UserNav } from "../src/components/Chrome";
import { Tabs, Tab } from "../src/components/Tabs";
import { PageHead } from "../src/components/PageHead";
import { Breadcrumb } from "../src/components/Breadcrumb";
import { Button } from "../src/components/Button";
import { Sep } from "../src/components/typography";

const meta = {
  title: "Layout/Chrome",
  component: Chrome,
} satisfies Meta<typeof Chrome>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A neutral product mark: blue-gradient rounded square with a white dash. */
const mark = (
  <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
    <defs>
      <linearGradient id="sb-mark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4f83c4" />
        <stop offset="1" stopColor="#2f5c96" />
      </linearGradient>
    </defs>
    <rect width="16" height="16" rx="3" fill="url(#sb-mark)" />
    <rect x="3.5" y="7.2" width="9" height="1.6" rx="0.8" fill="#ffffff" />
    <circle cx="8" cy="4.6" r="1.2" fill="#ffffff" />
  </svg>
);

export const FullChrome: Story = {
  name: "Header + merged tabs",
  render: () => (
    <Chrome>
      <ChromeTop>
        <Brand href="#" icon={mark}>
          Acme, Inc.
        </Brand>
        <UserNav>
          <span className="oui-mono">ugur@acme.dev</span>
          <Sep />
          <a href="#">Log out</a>
        </UserNav>
      </ChromeTop>
      <Tabs>
        <Tab href="#" active>
          Overview
        </Tab>
        <Tab href="#">Reports</Tab>
        <Tab href="#">Settings</Tab>
      </Tabs>
    </Chrome>
  ),
};

export const WithPageHead: Story = {
  name: "Page head + breadcrumb",
  render: () => (
    <div>
      <Chrome>
        <ChromeTop>
          <Brand href="#" icon={mark}>
            Acme, Inc.
          </Brand>
          <UserNav>
            <span className="oui-mono">ugur@acme.dev</span>
            <Sep />
            <a href="#">Log out</a>
          </UserNav>
        </ChromeTop>
        <Tabs>
          <Tab href="#" active>
            Overview
          </Tab>
          <Tab href="#">Reports</Tab>
          <Tab href="#">Settings</Tab>
        </Tabs>
      </Chrome>
      <div className="oui-main" style={{ maxWidth: 960, margin: "0 auto", padding: "18px 16px 36px" }}>
        <Breadcrumb items={[{ label: "Reports", href: "#" }, { label: "Quarterly summary" }]} />
        <PageHead
          title="Quarterly summary"
          actions={
            <>
              <Button href="#">Export CSV</Button>
              <Button variant="primary" href="#">
                + New report
              </Button>
            </>
          }
        />
      </div>
    </div>
  ),
};
