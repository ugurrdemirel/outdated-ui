import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Table,
  TableWrap,
  THead,
  TBody,
  TFoot,
  Tr,
  Th,
  ThSort,
  Td,
  NameLink,
  DangerLink,
  Toolbar,
  SearchInput,
  Badge,
  Pagination,
  Panel,
  Mono,
  Muted,
  Sep,
  Button,
} from "../src";

type Invoice = {
  no: string;
  client: string;
  issued: string;
  amount: string;
  status: "paid" | "overdue" | "draft";
};

const invoices: Invoice[] = [
  { no: "#1042", client: "Northwind Traders", issued: "2026-11-12", amount: "$2,400.00", status: "paid" },
  { no: "#1041", client: "Globex Corporation", issued: "2026-11-10", amount: "$890.00", status: "overdue" },
  { no: "#1040", client: "Initech", issued: "2026-11-08", amount: "$1,150.00", status: "draft" },
  { no: "#1039", client: "Umbrella LLC", issued: "2026-11-02", amount: "$3,075.00", status: "paid" },
  { no: "#1038", client: "Stark Industries", issued: "2026-10-28", amount: "$620.00", status: "overdue" },
];

function statusBadge(status: Invoice["status"]) {
  if (status === "paid") return <Badge tone="up">Paid</Badge>;
  if (status === "overdue") return <Badge tone="down">Overdue</Badge>;
  return <Badge tone="draft">Draft</Badge>;
}

const meta = {
  title: "Data/Table",
  component: Table,
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SortableZebra: Story = {
  name: "Sortable + zebra",
  render: () => (
    <div style={{ maxWidth: 860 }}>
      <Panel>
        <TableWrap>
          <Table striped>
            <caption className="oui-sr-only">Invoices</caption>
            <THead>
              <Tr>
                <Th style={{ width: 70 }}>No.</Th>
                <ThSort label="Client" href="#" active direction="asc" />
                <ThSort label="Issued" href="#" />
                <ThSort label="Amount" href="#" />
                <Th style={{ width: 90 }}>Status</Th>
                <Th>Actions</Th>
              </Tr>
            </THead>
            <TBody>
              {invoices.map((inv) => (
                <Tr key={inv.no} tone={inv.status === "overdue" ? "down" : undefined}>
                  <Td>
                    <Mono>{inv.no}</Mono>
                  </Td>
                  <Td>
                    <NameLink href="#">{inv.client}</NameLink>
                  </Td>
                  <Td>
                    <Muted>
                      <Mono>{inv.issued}</Mono>
                    </Muted>
                  </Td>
                  <Td>{inv.amount}</Td>
                  <Td>{statusBadge(inv.status)}</Td>
                  <Td style={{ whiteSpace: "nowrap" }}>
                    <a href="#">View</a>
                    <Sep />
                    <DangerLink href="#">Delete</DangerLink>
                  </Td>
                </Tr>
              ))}
            </TBody>
          </Table>
        </TableWrap>
      </Panel>
    </div>
  ),
};

export const WithToolbarAndPagination: Story = {
  name: "Toolbar + table + pagination",
  render: () => (
    <div style={{ maxWidth: 860 }}>
      <Panel>
        <Toolbar
          actions={
            <>
              <Muted>5 invoices</Muted>
              <Button variant="primary" href="#">
                + New invoice
              </Button>
            </>
          }
        >
          <label htmlFor="sb-filter-status">Status:</label>
          <select id="sb-filter-status" className="oui-select" defaultValue="">
            <option value="">All</option>
            <option>Paid</option>
            <option>Overdue</option>
            <option>Draft</option>
          </select>
          <SearchInput name="q" placeholder="Search invoices…" buttonLabel="Go" />
        </Toolbar>
        <TableWrap>
          <Table striped>
            <THead>
              <Tr>
                <ThSort label="No." href="#" />
                <ThSort label="Client" href="#" active direction="asc" />
                <ThSort label="Issued" href="#" />
                <ThSort label="Amount" href="#" />
                <Th style={{ width: 90 }}>Status</Th>
                <Th>Actions</Th>
              </Tr>
            </THead>
            <TBody>
              {invoices.map((inv) => (
                <Tr key={inv.no} tone={inv.status === "overdue" ? "down" : undefined}>
                  <Td>
                    <Mono>{inv.no}</Mono>
                  </Td>
                  <Td>
                    <NameLink href="#">{inv.client}</NameLink>
                  </Td>
                  <Td>
                    <Mono>{inv.issued}</Mono>
                  </Td>
                  <Td>{inv.amount}</Td>
                  <Td>{statusBadge(inv.status)}</Td>
                  <Td style={{ whiteSpace: "nowrap" }}>
                    <a href="#">View</a>
                    <Sep />
                    <DangerLink href="#">Delete</DangerLink>
                  </Td>
                </Tr>
              ))}
            </TBody>
            <TFoot>
              <Tr>
                <Td colSpan={6}>Totals for November: $8,135.00 across 5 invoices.</Td>
              </Tr>
            </TFoot>
          </Table>
        </TableWrap>
        <div style={{ padding: "7px 12px", borderTop: "1px solid #e3e3e3", background: "#fafafa" }}>
          <Pagination page={2} pageCount={9} summary="41–45 of 174" href={(p) => `?page=${p}`} />
        </div>
      </Panel>
    </div>
  ),
};

export const WithSummaryStrip: Story = {
  name: "With summary strip (tfoot)",
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <TableWrap>
        <Table>
          <caption className="oui-sr-only">Recent activity</caption>
          <THead>
            <Tr>
              <Th style={{ width: 140 }}>Time</Th>
              <Th>Event</Th>
            </Tr>
          </THead>
          <TBody>
            {[
              ["09:58:12 UTC", "Export finished", "ok"],
              ["09:57:11 UTC", "Export failed · exit 1", "fail"],
              ["09:52:11 UTC", "Backup uploaded · 1.2 GB", "ok"],
            ].map(([time, event, kind]) => (
              <Tr key={time}>
                <Td>
                  <Mono>{time}</Mono>
                </Td>
                <Td className={kind === "fail" ? "oui-result-fail" : "oui-result-ok"}>
                  {event}
                </Td>
              </Tr>
            ))}
          </TBody>
          <TFoot>
            <Tr>
              <Td colSpan={2}>
                Showing the 3 most recent of 214 events from the last 24 hours.
              </Td>
            </Tr>
          </TFoot>
        </Table>
      </TableWrap>
    </div>
  ),
};
