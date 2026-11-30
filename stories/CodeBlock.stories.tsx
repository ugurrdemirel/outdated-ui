import type { Meta, StoryObj } from "@storybook/react-vite";
import { Panel, PanelHead, PanelFoot, CodeBlock, Muted } from "../src";

const meta = {
  title: "Primitives/CodeBlock",
  component: CodeBlock,
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Usage: Story = {
  args: { children: "" },
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <PanelHead title="Getting started" note={<Muted>no frameworks, no assets</Muted>} />
        <div style={{ padding: 16 }}>
          <CodeBlock>{`import { Chrome, Tabs, Tab } from "outdated-ui";
import "outdated-ui/styles.css";

export default function Layout() {
  return (
    <Chrome>
      <Tabs>
        <Tab href="/" active>Overview</Tab>
        <Tab href="/reports">Reports</Tab>
      </Tabs>
    </Chrome>
  );
}`}</CodeBlock>
        </div>
        <PanelFoot>
          Rendered on the server, exactly as you'd expect. No hydration required
          for any of it.
        </PanelFoot>
      </Panel>
    </div>
  ),
};
