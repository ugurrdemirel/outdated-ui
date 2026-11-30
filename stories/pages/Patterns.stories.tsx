import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Chrome,
  ChromeTop,
  Brand,
  UserNav,
  Tabs,
  Tab,
  Container,
  Main,
  PageHead,
  Breadcrumb,
  Notice,
  NoticeOk,
  NoticeDown,
  Alert,
  Panel,
  PanelHead,
  PanelFoot,
  Button,
  Badge,
  StatStrip,
  Stat,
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
  Pagination,
  DataList,
  DataListRow,
  Form,
  Field,
  FieldRow,
  CheckboxField,
  TextInput,
  TextArea,
  Select,
  FormActions,
  Steps,
  Step,
  Avatar,
  Tag,
  AppFooter,
  Mono,
  Muted,
  Sep,
} from "../../src";

const meta = {
  title: "Pages/Patterns",
  parameters: {
    docs: {
      description: {
        component:
          "Full-page compositions built entirely from outdated-ui primitives — an admin index, a settings page and a wizard. No product, no story: just the era.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mark = (
  <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
    <defs>
      <linearGradient id="oui-patterns-mark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4f83c4" />
        <stop offset="1" stopColor="#2f5c96" />
      </linearGradient>
    </defs>
    <rect width="16" height="16" rx="3" fill="url(#oui-patterns-mark)" />
    <rect x="3.5" y="7.2" width="9" height="1.6" rx="0.8" fill="#ffffff" />
    <circle cx="8" cy="4.6" r="1.2" fill="#ffffff" />
  </svg>
);

function AppShell({
  active,
  children,
  signedOut = false,
}: {
  active: "overview" | "reports" | "settings";
  children: React.ReactNode;
  signedOut?: boolean;
}) {
  return (
    <div className="oui-root">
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
          <Tab href="#" active={active === "overview"}>
            Overview
          </Tab>
          <Tab href="#" active={active === "reports"}>
            Reports
          </Tab>
          <Tab href="#" active={active === "settings"}>
            Settings
          </Tab>
        </Tabs>
      </Chrome>
      {children}
      <AppFooter>
        © 2026 Acme, Inc.
        <Sep />
        <a href="#">Help</a>
        <Sep />
        <a href="#">API</a>
      </AppFooter>
    </div>
  );
}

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

/** The admin index: notice strip, toolbar, dense sortable table, pagination. */
export const AdminIndex: Story = {
  name: "Admin index",
  render: () => (
    <AppShell active="overview">
      <Container>
        <Main>
          <PageHead
            title="Invoices"
            actions={
              <>
                <Button href="#">Reports</Button>
                <Button variant="primary" href="#">
                  + New invoice
                </Button>
              </>
            }
          />

          <Notice>
            <strong>174 invoices</strong>
            <Sep />
            <NoticeOk>152 paid</NoticeOk>
            <Sep />
            <NoticeDown>6 overdue</NoticeDown>
            <Sep />
            $8,135.00 outstanding
          </Notice>

          <StatStrip>
            <Stat label="Revenue (30d)" value="$12,480" />
            <Stat label="Orders" value="1,204" />
            <Stat label="Refunds" value="23" />
            <Stat label="Conversion" value="3.4" unit="%" />
          </StatStrip>

          <Panel>
            <Toolbar
              actions={
                <>
                  <Muted>5 shown</Muted>
                  <Button href="#">Export</Button>
                </>
              }
            >
              <label htmlFor="pgs-status">Status:</label>
              <select id="pgs-status" className="oui-select" defaultValue="">
                <option value="">All</option>
                <option>Paid</option>
                <option>Overdue</option>
                <option>Draft</option>
              </select>
              <SearchInput name="q" placeholder="Search invoices…" buttonLabel="Go" />
            </Toolbar>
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
              </Table>
            </TableWrap>
            <div style={{ padding: "7px 12px", borderTop: "1px solid #e3e3e3", background: "#fafafa" }}>
              <Pagination page={2} pageCount={9} summary="41–45 of 174" href={(p) => `?page=${p}`} />
            </div>
          </Panel>
        </Main>
      </Container>
    </AppShell>
  ),
};

/** The settings page: data-list summary, form, danger zone. */
export const SettingsPage: Story = {
  name: "Settings page",
  render: () => (
    <AppShell active="settings">
      <Container>
        <Main>
          <Breadcrumb items={[{ label: "Settings", href: "#" }, { label: "Intranet" }]} />
          <PageHead title="Project settings" />

          <Panel>
            <PanelHead title="General" note={<Button href="#">Edit</Button>} />
            <DataList>
              <DataListRow label="Name">Intranet</DataListRow>
              <DataListRow label="URL">
                <Mono>https://acme.example.com/intranet</Mono>
              </DataListRow>
              <DataListRow label="Visibility">Organization — anyone signed in</DataListRow>
              <DataListRow label="Time zone">Europe/Istanbul</DataListRow>
            </DataList>
          </Panel>

          <Panel>
            <PanelHead title="Notifications" />
            <Form action="#" method="post">
              <Field
                label="Digest"
                htmlFor="stt-digest"
                hint="One email per day with everything you missed."
              >
                <Select id="stt-digest" name="digest" defaultValue="daily">
                  <option value="off">Off</option>
                  <option value="daily">Daily at 09:00</option>
                  <option value="weekly">Weekly on Monday</option>
                </Select>
              </Field>
              <Field label="Welcome note" htmlFor="stt-note" hint="Shown to new members on their first visit.">
                <TextArea id="stt-note" name="note" wide rows={3} placeholder="Welcome to the intranet…" />
              </Field>
              <CheckboxField
                id="stt-notify"
                name="notify"
                value="email"
                label="Email me when someone mentions me"
              />
              <FormActions>
                <Button type="submit" variant="primary">
                  Save changes
                </Button>
              </FormActions>
            </Form>
          </Panel>

          <Panel>
            <PanelHead title="Danger zone" />
            <div style={{ padding: 16 }}>
              <Alert tone="down">
                <strong>Deleting is forever.</strong> One click, no confirmation —
                period-typical.
              </Alert>
              <Button variant="danger" href="#">
                Delete this project
              </Button>
            </div>
          </Panel>
        </Main>
      </Container>
    </AppShell>
  ),
};

/** A three-step wizard: numbered step nav, one panel per step. */
export const WizardPage: Story = {
  name: "Wizard page",
  render: () => (
    <AppShell active="reports">
      <Container>
        <Main>
          <Breadcrumb items={[{ label: "Reports", href: "#" }, { label: "New report" }]} />
          <PageHead title="New report" />

          <Steps>
            <Step n={1} label="Details" state="done" href="#" />
            <Step n={2} label="Recipients" state="current" />
            <Step n={3} label="Review" />
          </Steps>

          <Panel>
            <PanelHead title="Step 2 of 3 — Recipients" note={<Tag tone="blue">beta</Tag>} />
            <Form action="#" method="post">
              <Field
                label="Send to"
                htmlFor="wz-emails"
                required
                hint="Comma-separate several addresses."
              >
                <TextInput id="wz-emails" name="emails" placeholder="ada@acme.dev, grace@acme.dev" />
              </Field>
              <Field label="Subject" htmlFor="wz-subject">
                <TextInput id="wz-subject" name="subject" defaultValue="[Acme] Weekly report" />
              </Field>
              <Field label="Message" htmlFor="wz-message">
                <TextArea id="wz-message" name="message" wide rows={4} placeholder="Anything to add before the report table?" />
              </Field>
              <CheckboxField
                id="wz-copy"
                name="copy"
                value="me"
                label="Send me a copy"
              />
              <FormActions>
                <Button href="#">‹ Back</Button>
                <Button type="submit" variant="primary">
                  Continue ›
                </Button>
              </FormActions>
            </Form>
          </Panel>
        </Main>
      </Container>
    </AppShell>
  ),
};

/** The team page: list group with avatars and trailing meta. */
export const TeamPage: Story = {
  name: "Team page",
  render: () => (
    <AppShell active="settings">
      <Container>
        <Main>
          <PageHead
            title="Team"
            actions={
              <Button variant="primary" href="#">
                + Invite member
              </Button>
            }
          />
          <Panel>
            <PanelHead title="Members" note={<Muted>3 of 20 seats used</Muted>} />
            <ul className="oui-list">
              {[
                ["Ugur K", "ugur@acme.dev", "admin", "blue"],
                ["Ada Lovelace", "ada@acme.dev", "editor", "default"],
                ["Grace Hopper", "grace@acme.dev", "pending", "default"],
              ].map(([name, email, role, tagTone]) => (
                <li className="oui-list-item" key={email}>
                  <Avatar name={name} />
                  <div className="oui-list-main">
                    <strong>{name}</strong> <Muted><Mono>{email}</Mono></Muted>
                  </div>
                  <div className="oui-list-trailing">
                    {tagTone === "blue" ? <Tag tone="blue">{role}</Tag> : <Tag>{role}</Tag>}
                    <Sep />
                    <a href="#">Edit</a>
                    <Sep />
                    <a className="oui-link-danger" href="#">
                      Remove
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </Main>
      </Container>
    </AppShell>
  ),
};
