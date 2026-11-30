import type { Meta, StoryObj } from "@storybook/react-vite";
import { Panel, PanelHead, List, ListItem, Avatar, Tag, Muted, Mono, Sep } from "../src";

const meta = {
  title: "Data/List",
  component: List,
} satisfies Meta<typeof List>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TeamMembers: Story = {
  name: "Team members",
  args: { children: null },
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <PanelHead title="Members" note={<Muted>14 of 20 seats used</Muted>} />
        <List>
          <ListItem
            leading={<Avatar name="Ugur K" />}
            trailing={<Tag tone="blue">admin</Tag>}
          >
            <strong>Ugur K</strong> <Muted>
              <Mono>ugur@acme.dev</Mono>
            </Muted>
          </ListItem>
          <ListItem
            leading={<Avatar name="Ada Lovelace" />}
            trailing={<Tag>editor</Tag>}
          >
            <strong>Ada Lovelace</strong> <Muted>
              <Mono>ada@acme.dev</Mono>
            </Muted>
          </ListItem>
          <ListItem
            leading={<Avatar name="Grace Hopper" />}
            trailing={
              <Muted>
                invited <Sep /> pending
              </Muted>
            }
          >
            <strong>Grace Hopper</strong> <Muted>
              <Mono>grace@acme.dev</Mono>
            </Muted>
          </ListItem>
        </List>
      </Panel>
    </div>
  ),
};

export const PlainLinks: Story = {
  name: "Plain link rows",
  args: { children: null },
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <List>
          <ListItem trailing={<Muted>2 days ago</Muted>}>
            <a href="#">Invoices — November export</a>
          </ListItem>
          <ListItem trailing={<Muted>last week</Muted>}>
            <a href="#">Invoices — October export</a>
          </ListItem>
        </List>
      </Panel>
    </div>
  ),
};
