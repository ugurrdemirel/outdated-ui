import type { Meta as SBMeta, StoryObj } from "@storybook/react-vite";
import {
  // chrome & layout
  Chrome,
  ChromeTop,
  Brand,
  UserNav,
  Tabs,
  Tab,
  Container,
  Main,
  SidebarLayout,
  Columns,
  Column,
  Rule,
  AppFooter,
  // feedback & data
  Notice,
  NoticeOk,
  NoticeDown,
  StatStrip,
  Stat,
  NewsTicker,
  Table,
  TableWrap,
  THead,
  TBody,
  Tr,
  Th,
  Td,
  List,
  ListItem,
  Badge,
  Tag,
  // content
  Promo,
  Media,
  Quote,
  Image,
  BarChart,
  Panel,
  PanelHead,
  PanelFoot,
  // forms & actions
  Form,
  Field,
  CheckboxField,
  TextInput,
  FormActions,
  Button,
  // text
  Text,
  Title,
  Meta,
  Muted,
  Mono,
  Sep,
} from "../../src";

const meta = {
  title: "Example pages/Finance site",
  parameters: {
    docs: {
      description: {
        component:
          "A gap-analysis exercise: a fictional bank's homepage built strictly from outdated-ui primitives. **Nothing here is finance-specific** — every block is composed from the generic set (Chrome, Promo, StatStrip, NewsTicker, SidebarLayout, Media, Quote, Image, Columns, Panel, Table, Form, BarChart, List…). Components added while building it: `Promo`, `Media`, `Quote`, `Image`, `Columns`/`Column`, `SidebarLayout`, `Rule`.",
      },
    },
  },
} satisfies SBMeta;

export default meta;
type Story = StoryObj<typeof meta>;

const mark = (
  <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
    <defs>
      <linearGradient id="fs-mark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4f83c4" />
        <stop offset="1" stopColor="#2f5c96" />
      </linearGradient>
    </defs>
    <rect width="16" height="16" rx="3" fill="url(#fs-mark)" />
    <path d="M3.5 12 6 4.5l2 4.5 2-4.5L12.5 12" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Wireframe "screenshots", drawn as inline SVG data URIs — no external assets, era rules. */
const newsThumb = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="54" viewBox="0 0 72 54"><rect width="72" height="54" fill="#eef5fd"/><path d="M6 42 L20 30 L34 34 L50 18 L66 24" fill="none" stroke="#5f96dc" stroke-width="2"/><rect x="6" y="7" width="30" height="5" rx="1" fill="#b8cfe8"/><rect x="6" y="16" width="20" height="4" rx="1" fill="#cfe0f2"/></svg>`,
)}`;

const appShot = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#f5f5f5"/><rect x="8" y="8" width="304" height="184" rx="3" fill="#ffffff" stroke="#b5b5b5"/><rect x="8" y="8" width="304" height="20" fill="#e9e9e9"/><circle cx="20" cy="18" r="4" fill="#cc231c"/><circle cx="32" cy="18" r="4" fill="#e6dc8c"/><circle cx="44" cy="18" r="4" fill="#57a336"/><rect x="8" y="28" width="72" height="164" fill="#f2f2f2" stroke="#e3e3e3"/><rect x="16" y="38" width="52" height="6" rx="1" fill="#b5b5b5"/><rect x="16" y="52" width="44" height="6" rx="1" fill="#c9c9c9"/><rect x="16" y="66" width="50" height="6" rx="1" fill="#c9c9c9"/><rect x="16" y="80" width="40" height="6" rx="1" fill="#c9c9c9"/><rect x="92" y="40" width="90" height="8" rx="1" fill="#b5b5b5"/><rect x="92" y="56" width="180" height="52" fill="#eef5fd" stroke="#cfe0f2"/><path d="M100 100 L128 88 L156 92 L186 72 L214 78 L242 62 L262 66" fill="none" stroke="#5f96dc" stroke-width="2"/><rect x="92" y="120" width="70" height="22" rx="3" fill="#5f96dc"/><rect x="104" y="129" width="46" height="4" rx="1" fill="#ffffff"/><rect x="92" y="150" width="180" height="6" rx="1" fill="#e3e3e3"/><rect x="92" y="162" width="150" height="6" rx="1" fill="#e3e3e3"/></svg>`,
)}`;

/** EUR-style rate history — 12 integer-point monthly bars. */
const accountBars = [
  { value: 3, title: "Jan · 3,120 new accounts" },
  { value: 4, title: "Feb · 4,208" },
  { value: 4, title: "Mar · 3,984" },
  { value: 6, title: "Apr · 5,902" },
  { value: 7, title: "May · 6,741" },
  { value: 12, state: "nodata" as const, title: "Jun · migration week, no data" },
  { value: 9, title: "Jul · 8,995" },
  { value: 10, title: "Aug · 10,220" },
  { value: 8, title: "Sep · 8,401" },
  { value: 11, title: "Oct · 11,006" },
  { value: 12, title: "Nov · 12,318" },
  { value: 10, title: "Dec (MTD) · 9,844" },
];

function Header() {
  return (
    <Chrome>
      <ChromeTop>
        <Brand href="#" icon={mark}>
          Meridian
        </Brand>
        <UserNav>
          <a href="#">Log in</a>
          <Sep />
          <a href="#">Open an account</a>
        </UserNav>
      </ChromeTop>
      <Tabs>
        <Tab href="#" active>
          Personal
        </Tab>
        <Tab href="#">Business</Tab>
        <Tab href="#">Rates &amp; fees</Tab>
        <Tab href="#">Help</Tab>
      </Tabs>
    </Chrome>
  );
}

function Sidebar() {
  return (
    <>
      <Panel>
        <PanelHead title="Open an account in minutes" />
        <Form action="#" method="post">
          <Field label="Full name" htmlFor="fs-name" required>
            <TextInput id="fs-name" name="name" placeholder="e.g. Ines Kara" />
          </Field>
          <Field
            label="Email"
            htmlFor="fs-email"
            required
            hint="We send one welcome email. That's it."
          >
            <TextInput id="fs-email" name="email" type="email" placeholder="you@example.com" />
          </Field>
          <CheckboxField
            id="fs-terms"
            name="terms"
            label="I agree to the terms and the era's cookie policy"
          />
          <FormActions>
            <Button type="submit" variant="primary" block>
              Open my account
            </Button>
          </FormActions>
        </Form>
        <PanelFoot>Deposits insured up to $250,000. Really.</PanelFoot>
      </Panel>

      <Panel>
        <PanelHead title="Today's rates" note={<Muted>09:41 UTC</Muted>} />
        <TableWrap>
          <Table striped>
            <caption className="oui-sr-only">Today's rates</caption>
            <THead>
              <Tr>
                <Th>Product</Th>
                <Th style={{ width: 70 }}>Rate</Th>
              </Tr>
            </THead>
            <TBody>
              {[
                ["Savings", "4.10%", "green"],
                ["1-Year fixed", "4.35%", "default"],
                ["30-yr mortgage", "5.20%", "default"],
                ["Business savings", "4.55%", "default"],
              ].map(([product, rate, tag]) => (
                <Tr key={product}>
                  <Td>
                    {product} {tag === "green" ? <Tag tone="green">top</Tag> : null}
                  </Td>
                  <Td>
                    <strong>{rate}</strong>
                  </Td>
                </Tr>
              ))}
            </TBody>
          </Table>
        </TableWrap>
        <PanelFoot>APR shown · fees: none. Really.</PanelFoot>
      </Panel>

      <Panel>
        <PanelHead title="Quick links" />
        <List>
          <ListItem trailing={<Muted>2 min</Muted>}>
            <a href="#">Open an account</a>
          </ListItem>
          <ListItem trailing={<Muted>3 min</Muted>}>
            <a href="#">Compare rates</a>
          </ListItem>
          <ListItem trailing={<Muted>—</Muted>}>
            <a href="#">Find a branch</a>
          </ListItem>
        </List>
      </Panel>

      <Panel>
        <PanelHead title="Holiday hours" />
        <div style={{ padding: 16 }}>
          <Text size="sm">
            Branches close at <strong>15:00</strong> on Dec 24 and reopen on
            Dec 26. The ATM never sleeps.
          </Text>
        </div>
      </Panel>
    </>
  );
}

/** The whole homepage — composed only from generic primitives. */
export const Homepage: Story = {
  name: "★ Meridian — homepage",
  render: () => (
    <div className="oui-root">
      <Header />
      <Container>
        <Main>
          <Promo
            title="Savings that keep it simple."
            actions={
              <>
                <Button variant="primary" href="#">
                  Open an account
                </Button>
                <Button href="#">See today's rates</Button>
              </>
            }
          >
            No monthly fees, no minimums, no small print written in 8pt gray.
            Your deposits are insured up to $250,000 — and a human answers on
            the first ring.
          </Promo>

          <StatStrip>
            <Stat label="Savings" value="4.10" unit="%" />
            <Stat label="1-Year fixed" value="4.35" unit="%" />
            <Stat label="30-yr mortgage" value="5.20" unit="%" />
            <Stat label="EUR/USD" value="1.0842" />
          </StatStrip>

          <NewsTicker
            label="Market update"
            duration={50}
            items={[
              <Mono key="1">EUR/USD 1.0842 ▲ 0.3%</Mono>,
              <Mono key="2">GBP/USD 1.2718 ▼ 0.1%</Mono>,
              <Mono key="3">10-YR 4.28% ▲ 2 bps</Mono>,
              <Mono key="4">GOLD 2,412 ▲ 0.6%</Mono>,
            ]}
          />

          <SidebarLayout width={280} sidebar={<Sidebar />}>
            <Panel>
              <PanelHead title="Latest news" note={<Meta>Updated hourly</Meta>} />
              <div style={{ padding: "4px 16px 10px" }}>
                <Media
                  leading={<Image src={newsThumb} alt="" width={72} height={54} />}
                  title="Rates hold steady for a third meeting"
                  href="#"
                  meta="12 Nov 2026 · 09:41 UTC"
                >
                  The committee kept its key rate unchanged and signaled
                  patience. Savings accounts, meanwhile, continue to do
                  something interesting.
                </Media>
                <Media
                  leading={<Image src={newsThumb} alt="" width={72} height={54} />}
                  title="Small banks keep winning the savings table"
                  href="#"
                  meta="11 Nov 2026 · 15:02 UTC"
                >
                  A survey of 240 institutions finds the best rates at the
                  places with the fewest marble lobbies.
                </Media>
                <Media
                  leading={<Image src={newsThumb} alt="" width={72} height={54} />}
                  title="Five questions to ask before a fixed deposit"
                  href="#"
                  meta="10 Nov 2026 · 11:20 UTC"
                >
                  Number four involves the word "penalty", and you should ask
                  it loudly.
                </Media>
              </div>
            </Panel>

            <Rule />

            <Columns>
              <Column>
                <Image
                  src={appShot}
                  alt="Screenshot of the Meridian web app"
                  width={320}
                  caption="The Meridian app — check balances, pay bills, pretend it's 2009."
                />
              </Column>
              <Column>
                <Panel>
                  <PanelHead title="What customers say" />
                  <div style={{ padding: 16 }}>
                    <Quote attribution="— Ines K., customer since 2011">
                      I opened my account by fax in 2009. Meridian has called me
                      back every single time, and my balance has never been
                      this interesting.
                    </Quote>
                  </div>
                  <PanelFoot>Reviews are real. The fax machine is retired.</PanelFoot>
                </Panel>
              </Column>
            </Columns>

            <Rule />

            <Panel>
              <PanelHead title="New accounts — last 12 months" note={<Meta>thousands, rounded</Meta>} />
              <BarChart
                bars={accountBars}
                max={12}
                unit="k"
                yTickCount={4}
                regions={[{ start: 0.44, width: 0.09, label: "migration" }]}
                xLabels={["Jan", "Mar", "May", "Jul", "Sep", "Nov"]}
                aria-label="Bar chart of new accounts opened per month over the last 12 months, in thousands."
              />
              <PanelFoot>
                One bar per month · the June gap is the core migration —
                <Muted> nobody's money was lost, only the counter.</Muted>
              </PanelFoot>
            </Panel>
          </SidebarLayout>
        </Main>
      </Container>

      <AppFooter>
        <div style={{ padding: "8px 0 12px" }}>
          <Columns>
            <Column>
              <Title as="h3">Products</Title>
              <List>
                <ListItem>
                  <a href="#">Savings</a>
                </ListItem>
                <ListItem>
                  <a href="#">Fixed deposits</a>
                </ListItem>
                <ListItem>
                  <a href="#">Mortgages</a>
                </ListItem>
              </List>
            </Column>
            <Column>
              <Title as="h3">Company</Title>
              <List>
                <ListItem>
                  <a href="#">About Meridian</a>
                </ListItem>
                <ListItem>
                  <a href="#">Careers</a>
                </ListItem>
                <ListItem>
                  <a href="#">Press</a>
                </ListItem>
              </List>
            </Column>
            <Column>
              <Title as="h3">Support</Title>
              <List>
                <ListItem>
                  <a href="#">Help center</a>
                </ListItem>
                <ListItem>
                  <a href="#">Find a branch</a>
                </ListItem>
                <ListItem>
                  <a href="#">Security</a>
                </ListItem>
              </List>
            </Column>
            <Column>
              <Title as="h3">Legal</Title>
              <List>
                <ListItem>
                  <a href="#">Terms</a>
                </ListItem>
                <ListItem>
                  <a href="#">Privacy</a>
                </ListItem>
                <ListItem>
                  <a href="#">Cookies</a>
                </ListItem>
              </List>
            </Column>
          </Columns>
        </div>
        <p style={{ borderTop: "1px solid #d8d8d8", paddingTop: 10 }}>
          © 2026 Meridian — a fictional bank for a design experiment
          <Sep />
          <a href="#">Privacy</a>
          <Sep />
          <a href="#">Terms</a>
          <Sep />
          rates shown are illustrative, deposits are insured by optimism
        </p>
      </AppFooter>
    </div>
  ),
};
