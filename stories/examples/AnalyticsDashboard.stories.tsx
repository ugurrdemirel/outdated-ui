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
  Columns,
  Column,
  Rule,
  Panel,
  PanelHead,
  PanelFoot,
  Toolbar,
  StatStrip,
  Stat,
  BarChart,
  Table,
  TableWrap,
  THead,
  TBody,
  Tr,
  Th,
  Td,
  DataList,
  DataListRow,
  ProgressBar,
  Button,
  Mono,
  Muted,
  Sep,
  AppFooter,
} from "../../src";

const meta = {
  title: "Example pages/Analytics dashboard",
  parameters: {
    docs: {
      description: {
        component:
          "A 2009-vintage web analytics dashboard, built strictly from generic primitives — Toolbar with a date range, StatStrip, BarChart, two ranking Tables, ProgressBar quotas and a DataList. **Zero analytics-specific components.**",
      },
    },
  },
} satisfies SBMeta;

export default meta;
type Story = StoryObj<typeof meta>;

const mark = (
  <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
    <rect width="16" height="16" rx="3" fill="#3a6cab" />
    <rect x="3.5" y="9" width="2.4" height="3.5" fill="#ffffff" />
    <rect x="6.8" y="6.5" width="2.4" height="6" fill="#ffffff" />
    <rect x="10.1" y="4" width="2.4" height="8.5" fill="#ffffff" />
  </svg>
);

/** 30 deterministic daily bars — weekends dip, the era's traffic napped on Saturdays. */
const dailyVisits = Array.from({ length: 30 }, (_, i) => {
  const weekday = (i + 2) % 7;
  const weekend = weekday === 5 || weekday === 6;
  const base = 420 + Math.round(Math.sin(i / 4) * 140) + i * 6;
  return {
    value: weekend ? Math.round(base * 0.55) : base,
    title: `Day ${i + 1} · ${weekend ? "weekend dip" : `${base} visits`}`,
  };
});

function Header() {
  return (
    <Chrome>
      <ChromeTop>
        <Brand href="#" icon={mark}>
          Statwatch
        </Brand>
        <UserNav>
          <span className="oui-mono">ugur@statwatch.dev</span>
          <Sep />
          <a href="#">Log out</a>
        </UserNav>
      </ChromeTop>
      <Tabs>
        <Tab href="#" active>
          Overview
        </Tab>
        <Tab href="#">Pages</Tab>
        <Tab href="#">Referrers</Tab>
        <Tab href="#">Settings</Tab>
      </Tabs>
    </Chrome>
  );
}

/** The dashboard — composed only from generic primitives. */
export const Dashboard: Story = {
  name: "★ Statwatch — dashboard",
  render: () => (
    <div>
      <Header />
      <Container>
        <Main>
          <Toolbar
            actions={
              <>
                <Muted>Nov 1 – Nov 12, 2026</Muted>
                <Button href="#">Compare</Button>
                <Button variant="primary" href="#">
                  Export CSV
                </Button>
              </>
            }
          >
            <label htmlFor="an-range">Range:</label>
            <select id="an-range" className="oui-select" defaultValue="30">
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
            </select>
            <label htmlFor="an-site">Site:</label>
            <select id="an-site" className="oui-select" defaultValue="meridian">
              <option value="meridian">meridian.example.com</option>
              <option value="herald">herald.example.com</option>
            </select>
          </Toolbar>

          <StatStrip>
            <Stat label="Visits (30d)" value="12,480" />
            <Stat label="Pageviews" value="31,902" />
            <Stat label="Avg time" value="2:41" />
            <Stat label="Bounce" value="38.2" unit="%" />
          </StatStrip>

          <Panel>
            <PanelHead title="Visits — last 30 days" note={<Muted>daily, midnight UTC</Muted>} />
            <BarChart
              bars={dailyVisits}
              max={800}
              unit="visits"
              yTickCount={5}
              xLabels={["Oct 14", "Oct 21", "Oct 28", "Nov 4", "Nov 11"]}
              aria-label="Bar chart of daily visits over the last 30 days; weekends dip noticeably."
            />
            <PanelFoot>
              One bar per day · weekends dip — <Muted>the era's traffic napped on Saturdays.</Muted>
            </PanelFoot>
          </Panel>

          <Columns>
            <Column>
              <Panel>
                <PanelHead title="Top pages" />
                <TableWrap>
                  <Table striped style={{ minWidth: 0 }}>
                    <caption className="oui-sr-only">Top pages</caption>
                    <THead>
                      <Tr>
                        <Th>Page</Th>
                        <Th style={{ width: 70 }}>Views</Th>
                        <Th style={{ width: 56 }}>Share</Th>
                      </Tr>
                    </THead>
                    <TBody>
                      {[
                        ["/", "4,812", "39%"],
                        ["/pricing", "2,204", "18%"],
                        ["/blog/the-33600k-modem", "1,687", "14%"],
                        ["/docs/api", "1,302", "10%"],
                        ["/login", "981", "8%"],
                      ].map(([page, views, share]) => (
                        <Tr key={page}>
                          <Td>
                            <Mono>{page}</Mono>
                          </Td>
                          <Td>{views}</Td>
                          <Td>{share}</Td>
                        </Tr>
                      ))}
                    </TBody>
                  </Table>
                </TableWrap>
              </Panel>
            </Column>
            <Column>
              <Panel>
                <PanelHead title="Top referrers" />
                <TableWrap>
                  <Table striped style={{ minWidth: 0 }}>
                    <caption className="oui-sr-only">Top referrers</caption>
                    <THead>
                      <Tr>
                        <Th>Source</Th>
                        <Th style={{ width: 70 }}>Visits</Th>
                        <Th style={{ width: 56 }}>Share</Th>
                      </Tr>
                    </THead>
                    <TBody>
                      {[
                        ["google.com", "7,611", "61%"],
                        ["(direct)", "4,021", "32%"],
                        ["news.ycombinator.com", "1,132", "9%"],
                        ["RSS feed", "640", "5%"],
                        ["the web ring", "312", "3%"],
                      ].map(([source, visits, share]) => (
                        <Tr key={source}>
                          <Td>{source}</Td>
                          <Td>{visits}</Td>
                          <Td>{share}</Td>
                        </Tr>
                      ))}
                    </TBody>
                  </Table>
                </TableWrap>
              </Panel>
            </Column>
          </Columns>

          <Rule />

          <Columns>
            <Column>
              <Panel>
                <PanelHead title="Storage & plan" />
                <div style={{ padding: 16, display: "grid", gap: 14 }}>
                  <ProgressBar
                    value={62}
                    tone="green"
                    label="Disk usage"
                    meta="3.1 GB of 5 GB used"
                  />
                  <ProgressBar
                    value={78}
                    tone="blue"
                    label="Bandwidth this month"
                    meta="39 GB of 50 GB — 12 days left"
                  />
                  <div>
                    <Button href="#">Upgrade plan</Button>
                  </div>
                </div>
                <PanelFoot>
                  Plan: Small Business <Sep /> renews 01 Jan 2027
                </PanelFoot>
              </Panel>
            </Column>
            <Column>
              <Panel>
                <PanelHead title="At a glance" />
                <DataList>
                  <DataListRow label="Site">meridian.example.com</DataListRow>
                  <DataListRow label="Tracking since">
                    <Mono>Mar 2003</Mono>
                  </DataListRow>
                  <DataListRow label="Total visits">1,204,811</DataListRow>
                  <DataListRow label="Best day">
                    Tuesday <Muted>(it is always Tuesday)</Muted>
                  </DataListRow>
                  <DataListRow label="Counter accuracy">
                    one visit per reload, <Muted>as tradition demands</Muted>
                  </DataListRow>
                </DataList>
              </Panel>
            </Column>
          </Columns>
        </Main>
      </Container>
      <AppFooter>
        © 2026 Statwatch — a fictional analytics tool for a design experiment
        <Sep />
        <a href="#">Docs</a>
        <Sep />
        <a href="#">Status</a>
        <Sep />
        counting since 2003, one pixel at a time
      </AppFooter>
    </div>
  ),
};
