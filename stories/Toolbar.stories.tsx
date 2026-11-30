import type { Meta, StoryObj } from "@storybook/react-vite";
import { Toolbar, SearchInput, Panel, TableWrap, Table, THead, TBody, Tr, Th, Td, Button, Tag, Muted, Sep } from "../src";

const meta = {
  title: "Forms/Toolbar",
  component: Toolbar,
} satisfies Meta<typeof Toolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Standalone: Story = {
  render: () => (
    <div style={{ maxWidth: 860 }}>
      <Toolbar
        actions={
          <>
            <Muted>128 results</Muted>
            <Button href="#">Export</Button>
          </>
        }
      >
        <label htmlFor="tb-status">Status:</label>
        <select id="tb-status" className="oui-select" defaultValue="">
          <option value="">All</option>
          <option>Active</option>
          <option>Archived</option>
        </select>
        <label htmlFor="tb-owner">Owner:</label>
        <select id="tb-owner" className="oui-select" defaultValue="">
          <option value="">Anyone</option>
          <option>Me</option>
        </select>
        <SearchInput name="q" placeholder="Search…" buttonLabel="Go" />
      </Toolbar>
    </div>
  ),
};

export const AttachedToTable: Story = {
  name: "Attached above a table (inside a panel)",
  render: () => (
    <div style={{ maxWidth: 860 }}>
      <Panel>
        <Toolbar
          actions={
            <>
              <Tag tone="blue">beta</Tag>
              <Button variant="primary" href="#">
                + New item
              </Button>
            </>
          }
        >
          <SearchInput name="q" placeholder="Search items…" />
        </Toolbar>
        <TableWrap>
          <Table>
            <THead>
              <Tr>
                <Th style={{ width: 160 }}>Name</Th>
                <Th>Path</Th>
                <Th style={{ width: 90 }}>Size</Th>
              </Tr>
            </THead>
            <TBody>
              {[
                ["annual-report.pdf", "/docs/2026/annual-report.pdf", "2.1 MB"],
                ["logo.png", "/assets/logo.png", "48 KB"],
              ].map(([name, path, size]) => (
                <Tr key={path}>
                  <Td>{name}</Td>
                  <Td>
                    <Muted>
                      <span className="oui-mono">{path}</span>
                    </Muted>
                  </Td>
                  <Td>{size}</Td>
                </Tr>
              ))}
            </TBody>
          </Table>
        </TableWrap>
        <div style={{ padding: "6px 12px", borderTop: "1px solid #e3e3e3", background: "#fafafa", fontSize: 11, color: "#767676" }}>
          2 of 128 files <Sep /> sorted by name
        </div>
      </Panel>
    </div>
  ),
};
