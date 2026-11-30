import type { Meta, StoryObj } from "@storybook/react-vite";
import { Panel, PanelHead, PanelFoot } from "../src/components/Panel";
import { ChartLegend } from "../src/components/BarChart";
import { Muted, Mono } from "../src/components/typography";

const meta = {
  title: "Primitives/Panel",
  component: Panel,
} satisfies Meta<typeof Panel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Bare: Story = {
  name: "Bare panel",
  args: { children: <div style={{ padding: 16 }}>Content</div> },
};

export const WithHeadAndFoot: Story = {
  name: "Panel with head and foot",
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <PanelHead
          title="Export history"
          note={
            <ChartLegend
              items={[
                { state: "ok", label: "Succeeded" },
                { state: "fail", label: "Failed" },
              ]}
            />
          }
        />
        <div style={{ padding: 16 }}>
          <Mono>export-2026-11-30.csv</Mono>
          <p className="oui-hint">
            Panels are white cards with a 1px border, 4px radius and a 1px drop
            shadow. The head is a subtle two-stop gradient with an inner white
            top-highlight.
          </p>
        </div>
        <PanelFoot>
          Exports are kept for 30 days · <Muted>the last run took 4 seconds.</Muted>
        </PanelFoot>
      </Panel>
    </div>
  ),
};

export const AsContainer: Story = {
  name: "Panel wrapping other primitives",
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <PanelHead title="Details" note={<Muted>Updated 2 minutes ago</Muted>} />
        <div style={{ padding: 16, fontSize: 12 }}>
          Tables, forms, charts, data lists and empty states all drop into
          panels without extra chrome.
        </div>
      </Panel>
    </div>
  ),
};
