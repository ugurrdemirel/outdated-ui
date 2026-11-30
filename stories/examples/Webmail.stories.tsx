import type { Meta as SBMeta, StoryObj } from "@storybook/react-vite";
import {
  Chrome,
  ChromeTop,
  Brand,
  UserNav,
  Tabs,
  Tab,
  Container,
  Main,
  SidebarLayout,
  Panel,
  PanelHead,
  PanelFoot,
  Toolbar,
  SearchInput,
  AdSlot,
  Table,
  TableWrap,
  THead,
  TBody,
  TFoot,
  Tr,
  Th,
  Td,
  Pagination,
  Button,
  Text,
  Meta,
  Muted,
  Mono,
  Sep,
  Tag,
  AppFooter,
} from "../../src";

const meta = {
  title: "Example pages/Webmail",
  parameters: {
    docs: {
      description: {
        component:
          "A 2005-vintage webmail inbox, built strictly from generic primitives — Toolbar with a wide SearchInput, a folder rail via SidebarLayout + List, a message Table (unread = bold, a native checkbox column), Pagination and a 'Sponsored links' AdSlot. **Zero mail-specific components.**",
      },
    },
  },
} satisfies SBMeta;

export default meta;
type Story = StoryObj<typeof meta>;

const mark = (
  <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
    <rect width="16" height="16" rx="3" fill="#3a6cab" />
    <path d="m3 5 5 4 5-4M3 5h10v6H3z" fill="none" stroke="#ffffff" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

type Message = {
  from: string;
  subject: string;
  time: string;
  size: string;
  unread?: boolean;
  attachment?: boolean;
};

const messages: Message[] = [
  { from: "IT Department", subject: "Your password expires in 3 days", time: "09:41", size: "2 KB", unread: true },
  { from: "Grandma", subject: "FW: FW: FW: FW: funny cat (open this!!)", time: "08:55", size: "1,204 KB", unread: true, attachment: true },
  { from: "Webmaster", subject: "Guestbook: 3 entries awaiting approval", time: "08:12", size: "3 KB" },
  { from: "MySQL", subject: "Nightly backup completed (1.2 GB)", time: "02:00", size: "1 KB" },
  { from: "The Weekly Modem", subject: "Issue #214 — is 56k a lifestyle?", time: "Yesterday", size: "18 KB" },
  { from: "IronPanel", subject: "IMAP service restarted on srv1", time: "Yesterday", size: "1 KB" },
  { from: "Ada Lovelace", subject: "Re: the analytical engine demo", time: "Yesterday", size: "4 KB" },
  { from: "The Herald Daily", subject: "Your daily Herald — roundabout update", time: "Nov 11", size: "31 KB" },
];

function Header() {
  return (
    <Chrome>
      <ChromeTop>
        <Brand href="#" icon={mark}>
          Postbox
        </Brand>
        <UserNav>
          <Mono>ugur@postbox.dev</Mono>
          <Sep />
          <a href="#">Settings</a>
          <Sep />
          <a href="#">Log out</a>
        </UserNav>
      </ChromeTop>
      <Tabs>
        <Tab href="#" active>
          Mail
        </Tab>
        <Tab href="#">Addresses</Tab>
        <Tab href="#">Calendar</Tab>
        <Tab href="#">Settings</Tab>
      </Tabs>
    </Chrome>
  );
}

function FolderRail() {
  return (
    <>
      <Panel>
        <PanelHead title="Folders" />
        <List2 />
      </Panel>
      <AdSlot label="Sponsored links" size="200×200" height={200} />
    </>
  );
}

/** Folder list — counts via trailing Mono, unread via bold text. */
function List2() {
  const folders: [string, number | null, boolean?][] = [
    ["Inbox", 12, true],
    ["Drafts", 2],
    ["Sent", null],
    ["Archive", null],
    ["Spam", 214],
    ["Trash", null],
  ];
  return (
    <ul className="oui-list">
      {folders.map(([name, count, unread]) => (
        <li className="oui-list-item" key={name}>
          <div className="oui-list-main">
            {unread ? (
              <a href="#">
                <Text size="md" bold>
                  {name}
                </Text>
              </a>
            ) : (
              <a href="#">{name}</a>
            )}
          </div>
          {count != null ? <Mono>{count}</Mono> : null}
        </li>
      ))}
    </ul>
  );
}

/** The inbox — composed only from generic primitives. */
export const Inbox: Story = {
  name: "★ Postbox — inbox",
  render: () => (
    <div>
      <Header />
      <Container>
        <Main>
          <SidebarLayout side="left" width={200} sidebar={<FolderRail />}>
            <Toolbar
              actions={
                <>
                  <Button href="#">Refresh</Button>
                  <Button variant="primary" href="#">
                    Compose
                  </Button>
                </>
              }
            >
              <SearchInput wide name="q" placeholder="Search mail…" buttonLabel="Go" />
            </Toolbar>

            <Panel>
              <PanelHead
                title="Inbox"
                note={<Meta>47 messages · 12 unread · 3,204 KB</Meta>}
              />
              <TableWrap>
                <Table>
                  <caption className="oui-sr-only">Inbox</caption>
                  <THead>
                    <Tr>
                      <Th style={{ width: 28 }}>
                        <input type="checkbox" aria-label="Select all messages" />
                      </Th>
                      <Th style={{ width: 150 }}>From</Th>
                      <Th>Subject</Th>
                      <Th style={{ width: 80 }}>Date</Th>
                      <Th style={{ width: 70 }}>Size</Th>
                    </Tr>
                  </THead>
                  <TBody>
                    {messages.map((m) => (
                      <Tr key={m.subject}>
                        <Td>
                          <input type="checkbox" aria-label={`Select message from ${m.from}`} />
                        </Td>
                        <Td>
                          <Text size="sm" bold={!!m.unread}>
                            {m.from}
                          </Text>
                        </Td>
                        <Td>
                          <a href="#">
                            <Text size="sm" bold={!!m.unread}>
                              {m.subject}
                            </Text>
                          </a>{" "}
                          {m.attachment ? <Tag tone="blue">attachment</Tag> : null}
                          {m.unread && m === messages[0] ? <Tag tone="red">new</Tag> : null}
                        </Td>
                        <Td>
                          <Mono>{m.time}</Mono>
                        </Td>
                        <Td>
                          <Muted>
                            <Mono>{m.size}</Mono>
                          </Muted>
                        </Td>
                      </Tr>
                    ))}
                  </TBody>
                  <TFoot>
                    <Tr>
                      <Td colSpan={5}>
                        Showing 8 of 47 · the chain mail from Grandma counts as
                        one message, technically.
                      </Td>
                    </Tr>
                  </TFoot>
                </Table>
              </TableWrap>
              <div style={{ padding: "7px 12px", borderTop: "1px solid #e3e3e3", background: "#fafafa" }}>
                <Pagination page={1} pageCount={6} summary="1–8 of 47" href={(p) => `?page=${p}`} />
              </div>
            </Panel>
          </SidebarLayout>
        </Main>
      </Container>
      <AppFooter>
        © 2026 Postbox — a fictional webmail for a design experiment
        <Sep />
        <a href="#">Quota</a>
        <Sep />
        <a href="#">Spam policy</a>
        <Sep />
        replies arrive at 33.6k, eventually
      </AppFooter>
    </div>
  ),
};
