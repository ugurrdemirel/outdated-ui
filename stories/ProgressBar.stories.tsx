import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProgressBar, Panel, PanelHead, PanelFoot, Button, Muted, Sep } from "../src";

const meta = {
  title: "Feedback/ProgressBar",
  component: ProgressBar,
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const UploadProgress: Story = {
  name: "Green with caption",
  args: {
    value: 62,
    max: 100,
    tone: "green",
    label: "Upload progress",
    meta: (
      <>
        62 of 100 files · 418 MB of 675 MB
      </>
    ),
  },
};

export const Blue: Story = {
  name: "Blue",
  args: {
    value: 30,
    max: 100,
    tone: "blue",
    label: "Migration progress",
  },
};

export const InPanel: Story = {
  name: "In a panel (backup job)",
  args: { value: 38, max: 100 },
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <PanelHead title="nightly-intranet" note={<Muted>Started 02:00 UTC</Muted>} />
        <div style={{ padding: 16 }}>
          <ProgressBar
            value={38}
            max={100}
            label="Backup progress"
            meta="1,204 of 3,169 files · 1.2 GB of 3.1 GB · ETA 4 minutes"
          />
        </div>
        <PanelFoot>
          You can keep working while this runs <Sep /> the archive is verified automatically.
        </PanelFoot>
      </Panel>
    </div>
  ),
};

export const EdgeCases: Story = {
  name: "Empty and complete",
  args: { value: 0, max: 100 },
  render: () => (
    <div style={{ maxWidth: 480, display: "grid", gap: 14 }}>
      <ProgressBar value={0} max={100} label="Not started" />
      <ProgressBar value={100} max={100} tone="blue" label="Complete" />
    </div>
  ),
};
