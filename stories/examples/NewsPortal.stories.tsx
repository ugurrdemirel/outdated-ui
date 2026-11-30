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
  Columns,
  Column,
  Rule,
  Panel,
  PanelHead,
  PanelFoot,
  Alert,
  Media,
  Image,
  List,
  ListItem,
  SearchInput,
  AdSlot,
  Text,
  Heading,
  Meta,
  Muted,
  Mono,
  Sep,
  FieldRow,
  TextInput,
  Button,
  WebBadge,
  AppFooter,
} from "../../src";

const meta = {
  title: "Example pages/News portal",
  parameters: {
    docs: {
      description: {
        component:
          "A 2008-vintage news portal built strictly from generic primitives — Chrome, Alert, SidebarLayout, Media, Image, Heading, List, SearchInput, AdSlot, WebBadge. **Zero news-specific components.** The numbered 'Most read' list, bylines, weather box and breaking banner are all compositions.",
      },
    },
  },
} satisfies SBMeta;

export default meta;
type Story = StoryObj<typeof meta>;

const mark = (
  <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
    <rect width="16" height="16" rx="2" fill="#333333" />
    <rect x="3" y="4" width="10" height="1.6" fill="#ffffff" />
    <rect x="3" y="7" width="10" height="1.6" fill="#ffffff" />
    <rect x="3" y="10" width="6" height="1.6" fill="#ffffff" />
  </svg>
);

const photo = (bg: string, accent: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="110" viewBox="0 0 160 110"><rect width="160" height="110" fill="${bg}"/><rect x="14" y="14" width="52" height="34" rx="2" fill="${accent}"/><rect x="76" y="20" width="70" height="5" rx="1" fill="rgba(0,0,0,.25)"/><rect x="76" y="30" width="56" height="5" rx="1" fill="rgba(0,0,0,.18)"/><rect x="76" y="40" width="64" height="5" rx="1" fill="rgba(0,0,0,.12)"/><circle cx="118" cy="72" r="18" fill="${accent}"/><rect x="14" y="66" width="80" height="5" rx="1" fill="rgba(0,0,0,.2)"/><rect x="14" y="76" width="64" height="5" rx="1" fill="rgba(0,0,0,.14)"/></svg>`,
  )}`;

const topPhoto = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="260" viewBox="0 0 560 260"><rect width="560" height="260" fill="#e9e4da"/><rect x="0" y="196" width="560" height="64" fill="#d6cfbf"/><rect x="0" y="60" width="560" height="8" fill="#b5b5b5"/><g fill="#8a8a8a">${Array.from({ length: 5 }, (_, row) =>
    Array.from({ length: 14 }, (_, seat) => `<circle cx="${40 + seat * 38}" cy="${110 + row * 30}" r="9"/>`).join(""),
  ).join("")}</g><rect x="222" y="36" width="116" height="70" rx="3" fill="#3a6cab"/><rect x="238" y="52" width="84" height="5" rx="1" fill="#ffffff"/><rect x="238" y="64" width="64" height="5" rx="1" fill="rgba(255,255,255,.7)"/><rect x="238" y="76" width="74" height="5" rx="1" fill="rgba(255,255,255,.7)"/></svg>`,
)}`;

function Header() {
  return (
    <Chrome>
      <ChromeTop>
        <Brand href="#" icon={mark}>
          The Herald
        </Brand>
        <UserNav>
          <span className="oui-mono">Tue, 12 Nov 2026 · Istanbul 14°C, partly cloudy</span>
          <Sep />
          <a href="#">Sign in</a>
          <Sep />
          <a href="#">Subscribe</a>
        </UserNav>
      </ChromeTop>
      <Tabs>
        <Tab href="#" active>
          Home
        </Tab>
        <Tab href="#">World</Tab>
        <Tab href="#">Business</Tab>
        <Tab href="#">Sport</Tab>
        <Tab href="#">Culture</Tab>
        <Tab href="#">Tech</Tab>
      </Tabs>
    </Chrome>
  );
}

function Sidebar() {
  return (
    <>
      <Panel>
        <PanelHead title="Search the Herald" />
        <div style={{ padding: 12 }}>
          <SearchInput wide name="q" placeholder="e.g. budget, 1998" buttonLabel="Go" />
        </div>
      </Panel>

      <AdSlot size="300×250" height={250} />

      <Panel>
        <PanelHead title="Most read" note={<Muted>last 24h</Muted>} />
        <List>
          {[
            "The 33.6k modem, twenty years on",
            "Council votes on the roundabout: a timeline",
            "Is your fax machine plotting against you?",
            "Weather: an honest forecast for once",
            "The guestbook is back, and it is glorious",
          ].map((title, i) => (
            <ListItem
              key={title}
              leading={
                <Text size="sm" bold muted>
                  {i + 1}.
                </Text>
              }
            >
              <a href="#">{title}</a>
            </ListItem>
          ))}
        </List>
      </Panel>

      <Panel>
        <PanelHead title="Weather" note={<Muted>Herald Weather Co.</Muted>} />
        <List>
          {[
            ["Istanbul", "14°C · partly cloudy"],
            ["Ankara", "9°C · rain later"],
            ["Izmir", "17°C · sunny"],
            ["Erzurum", "−2°C · snow, obviously"],
          ].map(([city, forecast]) => (
            <ListItem key={city} trailing={<Mono>{forecast.split(" · ")[0]}</Mono>}>
              {city} <Muted>· {forecast.split(" · ")[1]}</Muted>
            </ListItem>
          ))}
        </List>
        <PanelFoot>Forecast issued 06:00 UTC · accuracy not implied.</PanelFoot>
      </Panel>

      <Panel>
        <PanelHead title="The Herald, by email" />
        <div style={{ padding: 12 }}>
          <FieldRow label="Email" htmlFor="hp-news-email">
            <TextInput id="hp-news-email" type="email" placeholder="you@example.com" />
          </FieldRow>
          <Button variant="primary" block href="#">
            Subscribe
          </Button>
        </div>
        <PanelFoot>One email a day. Unsubscribe whenever.</PanelFoot>
      </Panel>
    </>
  );
}

/** The whole homepage — composed only from generic primitives. */
export const Homepage: Story = {
  name: "★ The Herald — homepage",
  render: () => (
    <div>
      <Header />
      <Container>
        <Main>
          <Alert tone="down" role="alert">
            <strong>Breaking.</strong> Parliament passes the budget after a
            14-hour session — the roundabout vote has been postponed
            indefinitely.{" "}
            <a href="#">Full analysis</a>
          </Alert>

          <SidebarLayout width={300} sidebar={<Sidebar />}>
            {/* top story */}
            <article>
              <Image
                src={topPhoto}
                alt="Delegates in the assembly hall after the final vote"
                width={560}
                caption="Delegates applaud after the final vote · photograph: Herald archives, 1998 (digital tint added)"
              />
              <div style={{ marginTop: 10 }}>
                <Heading>Budget passes at dawn; the roundabout lives to fight another day</Heading>
                <Text as="p" size="sm" style={{ marginTop: 6 }}>
                  After fourteen hours of debate, two dropped microphones and
                  one memorable impersonation of the mayor, the assembly passed
                  the 2027 budget by 41 votes to 12. The roundabout — briefly
                  proposed for removal — remains, with a roundabout working
                  group to report back in spring.
                </Text>
                <Meta as="div" className="oui-media-meta">
                  By A. Reporter · Tue 12 Nov 2026, 06:41 UTC
                </Meta>
                <p style={{ marginTop: 6 }}>
                  <a href="#">Read the full story</a>
                  <Sep />
                  <a href="#">
                    <span aria-hidden="true">▶</span> Watch the session (14:32)
                  </a>
                </p>
              </div>
            </article>

            <Rule />

            {/* secondary stories, three across */}
            <Columns>
              {[
                ["Business", "Local bank still promises pens that work", "#eef5fd", "#5f96dc"],
                ["Sport", "Roundabout FC draw 2–2 in the fog", "#eaf3ec", "#5e9040"],
                ["Culture", "Museum unveils modem wing", "#fdeeed", "#b03a34"],
              ].map(([section, title, bg, accent]) => (
                <Column key={title}>
                  <Meta as="div" style={{ marginBottom: 4 }}>
                    {section}
                  </Meta>
                  <Media
                    leading={<Image src={photo(bg, accent)} alt="" width={96} height={66} />}
                    title={title}
                    href="#"
                    meta="11 Nov 2026"
                  >
                    A short teaser in the era's favorite format: thumbnail left,
                    two lines of summary right, and a date underneath.
                  </Media>
                </Column>
              ))}
            </Columns>

            <Rule />

            <Columns>
              <Column>
                <Panel>
                  <PanelHead title="Business" />
                  <div style={{ padding: "4px 16px 8px" }}>
                    <Media title="Pens that work: the startup charging $9 each" href="#" meta="12 Nov">
                      Investors are skeptical. The pen works.
                    </Media>
                    <Media title="Fax machine sales rise for a third year" href="#" meta="11 Nov">
                      Nobody is claiming to understand this.
                    </Media>
                  </div>
                </Panel>
              </Column>
              <Column>
                <Panel>
                  <PanelHead title="Tech" />
                  <div style={{ padding: "4px 16px 8px" }}>
                    <Media title="New browser promises to render pages in order" href="#" meta="12 Nov">
                      Early builds show the page, then the other page.
                    </Media>
                    <Media title="CSS committee adds second shadow color" href="#" meta="10 Nov">
                      Designers everywhere: finally.
                    </Media>
                  </div>
                </Panel>
              </Column>
            </Columns>
          </SidebarLayout>
        </Main>
      </Container>

      <AppFooter>
        <div style={{ padding: "8px 0", textAlign: "center", display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap" }}>
          <WebBadge tone="blue">Best viewed
            <br />in Netscape 4.0</WebBadge>
          <WebBadge tone="gray">Made with
            <br />Notepad</WebBadge>
          <WebBadge tone="green">Best viewed
            <br />with any browser</WebBadge>
        </div>
        <p style={{ borderTop: "1px solid #d8d8d8", paddingTop: 10 }}>
          © 2026 The Herald — a fictional newspaper for a design experiment
          <Sep />
          <a href="#">About</a>
          <Sep />
          <a href="#">Contact</a>
          <Sep />
          <a href="#">RSS 2.0</a>
          <Sep />
          set in 13px Helvetica, as the founders intended
        </p>
      </AppFooter>
    </div>
  ),
};
