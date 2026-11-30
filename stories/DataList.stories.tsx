import type { Meta, StoryObj } from "@storybook/react-vite";
import { Panel, PanelHead, PanelFoot, DataList, DataListRow, Mono, Muted, Button, Alert, Sep } from "../src";

const meta = {
  title: "Data/DataList",
  component: DataList,
} satisfies Meta<typeof DataList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ProjectSettings: Story = {
  name: "Settings summary",
  args: { children: null },
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <PanelHead
          title="intranet"
          note={<Button href="#">Edit</Button>}
        />
        <DataList>
          <DataListRow label="Name">Intranet</DataListRow>
          <DataListRow label="URL">
            <Mono>https://acme.example.com/intranet</Mono>
          </DataListRow>
          <DataListRow label="Visibility">Organization — anyone signed in</DataListRow>
          <DataListRow label="Time zone">Europe/Istanbul</DataListRow>
          <DataListRow label="Members">14</DataListRow>
          <DataListRow label="API key">
            <Mono>sk_demo_00_NOT_A_REAL_KEY_00</Mono>
          </DataListRow>
        </DataList>
        <PanelFoot>
          Created on 2026-01-14 by <Mono>ugur@acme.dev</Mono> <Sep /> last change 2 days ago.
        </PanelFoot>
      </Panel>
    </div>
  ),
};

export const WithDangerZone: Story = {
  name: "With danger zone (era settings page)",
  args: { children: null },
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <PanelHead title="intranet" note={<Button href="#">Edit</Button>} />
        <DataList>
          <DataListRow label="Name">Intranet</DataListRow>
          <DataListRow label="Visibility">Organization — anyone signed in</DataListRow>
          <DataListRow label="Members">14</DataListRow>
        </DataList>
      </Panel>

      <Panel>
        <PanelHead title="Danger zone" />
        <div style={{ padding: 16 }}>
          <Alert tone="down">
            <strong>Deleting is forever.</strong> The period-appropriate single
            click, no confirmation. Today you would ask twice — but this is a
            museum piece.
          </Alert>
          <Button variant="danger" href="#">
            Delete this project
          </Button>
        </div>
      </Panel>
    </div>
  ),
};
