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
  Image,
  Rating,
  AdSlot,
  List,
  ListItem,
  Button,
  Label,
  Figure,
  Text,
  Heading,
  Meta,
  Muted,
  Mono,
  Sep,
  Tag,
  WebBadge,
  AppFooter,
} from "../../src";

const meta = {
  title: "Example pages/Game review site",
  parameters: {
    docs: {
      description: {
        component:
          "A 2006-vintage game review site, built strictly from generic primitives — Chrome, Image, Heading, Figure, Label, Columns, Panel, List, Rating, AdSlot, WebBadge. **Zero game-specific components:** the big score box is `Label` + `Figure` in a tinted panel, 'The good / The bad' are Lists with colored markers, and the pixel-art screenshots are inline SVG data URIs.",
      },
    },
  },
} satisfies SBMeta;

export default meta;
type Story = StoryObj<typeof meta>;

const mark = (
  <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
    <rect width="16" height="16" rx="3" fill="#2e2e2e" />
    <path d="M5 5.5 11 8l-6 2.5z" fill="#7df05a" />
    <rect x="4" y="11.5" width="2" height="2" fill="#ffffff" opacity="0.7" />
    <rect x="7" y="11.5" width="2" height="2" fill="#ffffff" opacity="0.4" />
  </svg>
);

/** 8-bit pixel scenes as inline SVG data URIs — no external assets, era rules. */
const pixelScene = (sky: string, ground: string, accent: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="100" viewBox="0 0 150 100" shape-rendering="crispEdges"><rect width="150" height="100" fill="${sky}"/><rect x="18" y="12" width="24" height="6" fill="#ffffff" opacity="0.65"/><rect x="24" y="8" width="14" height="6" fill="#ffffff" opacity="0.65"/><rect x="0" y="74" width="150" height="26" fill="${ground}"/>${[0, 1, 2, 3, 4, 5, 6, 7]
      .map((i) => `<rect x="${i * 20}" y="70" width="12" height="4" fill="rgba(0,0,0,.25)"/>`)
      .join("")}<rect x="98" y="46" width="12" height="28" fill="${accent}"/><rect x="100" y="38" width="8" height="8" fill="#f2c9a0"/><rect x="42" y="54" width="16" height="20" fill="#7a5c3e"/><rect x="46" y="48" width="8" height="8" fill="#2e2e2e"/></svg>`,
  )}`;

const featuredShot = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="230" viewBox="0 0 460 230" shape-rendering="crispEdges"><rect width="460" height="230" fill="#86b7e8"/><rect x="40" y="30" width="36" height="10" fill="#ffffff" opacity="0.7"/><rect x="48" y="24" width="22" height="10" fill="#ffffff" opacity="0.7"/><rect x="330" y="46" width="44" height="12" fill="#ffffff" opacity="0.6"/><rect x="338" y="40" width="28" height="12" fill="#ffffff" opacity="0.6"/><rect x="0" y="120" width="460" height="18" fill="#5e7ba8"/><rect x="0" y="138" width="460" height="92" fill="#5e8b4a"/>${[
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
  ]
    .map((i) => `<rect x="${i * 22}" y="134" width="14" height="4" fill="rgba(0,0,0,.28)"/>`)
    .join("")}<rect x="52" y="88" width="120" height="52" fill="#7a7a7a"/><rect x="48" y="80" width="128" height="10" fill="#8a8a8a"/>${[
    0, 1, 2, 3, 4, 5, 6,
  ]
    .map((i) => `<rect x="${56 + i * 18}" y="72" width="10" height="10" fill="#8a8a8a"/>`)
    .join("")}<rect x="96" y="58" width="4" height="24" fill="#2e2e2e"/><path d="M100 58 l30 6 -30 6z" fill="#cc231c"/><rect x="280" y="96" width="16" height="42" fill="#4a3a6e"/><rect x="284" y="86" width="8" height="10" fill="#f2c9a0"/><rect x="296" y="118" width="20" height="12" fill="#b08d57"/><rect x="330" y="150" width="12" height="34" fill="#2e6b1e"/><rect x="333" y="144" width="6" height="6" fill="#57a336"/></svg>`,
)}`;

type Review = {
  game: string;
  score: number;
  platform: string;
  date: string;
  sky: string;
  ground: string;
  accent: string;
};

const verdict = (score: number) =>
  score >= 9 ? "Great" : score >= 7.5 ? "Good" : score >= 6 ? "Okay" : "Poor";

const latest: Review[] = [
  { game: "Barrowmere", score: 9.2, platform: "PC · PS2", date: "12 Nov 2026", sky: "#86b7e8", ground: "#5e8b4a", accent: "#4a3a6e" },
  { game: "Night Driver 2", score: 8.4, platform: "PC", date: "10 Nov 2026", sky: "#2e2e3e", ground: "#3a3a4a", accent: "#cc231c" },
  { game: "Farm & Fief", score: 7.1, platform: "PC", date: "08 Nov 2026", sky: "#a8d0e8", ground: "#8aa85e", accent: "#b08d57" },
  { game: "Dungeon Grocery", score: 6.5, platform: "PC · Console", date: "05 Nov 2026", sky: "#3e3e5e", ground: "#4a4a6e", accent: "#d99a2b" },
  { game: "Leadfoot Rally", score: 4.2, platform: "Console", date: "02 Nov 2026", sky: "#c9c9c9", ground: "#8a8a8a", accent: "#cc231c" },
];

function Header() {
  return (
    <Chrome>
      <ChromeTop>
        <Brand href="#" icon={mark}>
          Pixel Vault
        </Brand>
        <UserNav>
          <span className="oui-mono">members online: 1,337</span>
          <Sep />
          <a href="#">Log in</a>
          <Sep />
          <a href="#">Register</a>
        </UserNav>
      </ChromeTop>
      <Tabs>
        <Tab href="#" active>
          Reviews
        </Tab>
        <Tab href="#">Previews</Tab>
        <Tab href="#">News</Tab>
        <Tab href="#">Guides</Tab>
        <Tab href="#">Forums</Tab>
      </Tabs>
    </Chrome>
  );
}

function Sidebar() {
  return (
    <>
      <Panel>
        <PanelHead title="Latest reviews" note={<Muted>score /10</Muted>} />
        <List>
          {latest.map((r) => (
            <ListItem
              key={r.game}
              trailing={<Rating value={r.score / 2} aria-hidden />}
            >
              <a href="#">
                <Text size="md" bold>
                  {r.game}
                </Text>
              </a>
              <Meta as="div">
                {r.platform} <Sep /> {r.date}
              </Meta>
            </ListItem>
          ))}
        </List>
      </Panel>

      <AdSlot size="300×250" height={250} />

      <Panel>
        <PanelHead title="This week's releases" />
        <List>
          {[
            ["Harbor Keeper", "Fri"],
            ["Sky Farming Tycoon", "Fri"],
            ["The Last Elevator", "Wed"],
            ["Grandmoth: Enhanced", "Tue"],
          ].map(([game, day]) => (
            <ListItem key={game} trailing={<Mono>{day}</Mono>}>
              {game}
            </ListItem>
          ))}
        </List>
        <PanelFoot>All dates UTC. All dates approximate.</PanelFoot>
      </Panel>

      <Panel>
        <PanelHead title="Forums: hot threads" />
        <List>
          <ListItem trailing={<Muted>412</Muted>}>
            <a href="#">Is 9.2 too high?</a>
          </ListItem>
          <ListItem trailing={<Muted>208</Muted>}>
            <a href="#">The horse has opinions (spoilers)</a>
          </ListItem>
          <ListItem trailing={<Muted>77</Muted>}>
            <a href="#">Patch 1.01 broke my inn save</a>
          </ListItem>
        </List>
      </Panel>
    </>
  );
}

/** The homepage — composed only from generic primitives. */
export const Homepage: Story = {
  name: "★ Pixel Vault — homepage",
  render: () => (
    <div>
      <Header />
      <Container>
        <Main>
          <SidebarLayout width={300} sidebar={<Sidebar />}>
            {/* featured review */}
            <Columns>
              <Column>
                <Meta as="div" style={{ marginBottom: 4 }}>
                  Review <Sep /> {latest[0].platform} <Sep /> {latest[0].date}
                </Meta>
                <Image
                  src={featuredShot}
                  alt="Pixel-art scene from Barrowmere: a keep, a rider and a pine at dusk"
                  width={460}
                  caption="The mill at dusk — one of 400 hand-lit scenes, every single pixel placed by hand."
                />
                <div style={{ marginTop: 10 }}>
                  <Heading>
                    Barrowmere review: a weekend well wasted
                  </Heading>
                  <Text as="p" size="sm" style={{ marginTop: 6 }}>
                    Ten hours in, our hero still refuses to hurry. The keep
                    guards its secrets at a walking pace, the inventory plays
                    Tetris with your conscience, and the horse — a first for
                    the series — has opinions. It is slow, it is confident, and
                    it is the best thing we have played this year.
                  </Text>
                  <Meta as="div" className="oui-media-meta">
                    By the Pixel Vault staff · played to the credits, twice
                  </Meta>
                  <p style={{ marginTop: 6 }}>
                    <a href="#">Read the full review</a>
                    <Sep />
                    <a href="#">
                      <span aria-hidden="true">▶</span> Watch the first 20
                      minutes
                    </a>
                  </p>
                </div>
              </Column>
              <Column style={{ flex: "0 0 120px" }}>
                <Panel style={{ marginBottom: 8 }}>
                  <div
                    style={{
                      padding: "10px 12px 14px",
                      textAlign: "center",
                      background: "var(--oui-up-bg)",
                      borderBottom: "1px solid var(--oui-up-border)",
                    }}
                  >
                    <Label>Score</Label>
                    <Figure>9.2</Figure>
                    <div>
                      <Text size="sm" bold className="oui-result-ok">
                        {verdict(latest[0].score)}
                      </Text>
                    </div>
                  </div>
                  <div style={{ padding: "10px 12px", textAlign: "center" }}>
                    <Rating value={latest[0].score / 2} />
                    <Meta as="div" style={{ marginTop: 4 }}>
                      staff verdict
                    </Meta>
                  </div>
                </Panel>
              </Column>
            </Columns>

            <Rule />

            {/* the good / the bad */}
            <Columns>
              <Column>
                <Panel>
                  <PanelHead title="The good" />
                  <List>
                    {[
                      "Writing that respects your weekend",
                      "Inventory Tetris is back, and it slaps",
                      "The horse has opinions",
                      "Four hundred hand-lit scenes",
                    ].map((pro) => (
                      <ListItem
                        key={pro}
                        leading={
                          <Text size="md" bold className="oui-result-ok">
                            +
                          </Text>
                        }
                      >
                        {pro}
                      </ListItem>
                    ))}
                  </List>
                </Panel>
              </Column>
              <Column>
                <Panel>
                  <PanelHead title="The bad" />
                  <List>
                    {[
                      "Saves only at inns — romantic, punishing",
                      "One door needs a key found 40 hours earlier",
                      "The mini-map gets lost on purpose",
                    ].map((con) => (
                      <ListItem
                        key={con}
                        leading={
                          <Text size="md" bold className="oui-result-fail">
                            −
                          </Text>
                        }
                      >
                        {con}
                      </ListItem>
                    ))}
                  </List>
                </Panel>
              </Column>
            </Columns>

            <Rule />

            {/* latest review cards */}
            <Meta as="div" style={{ marginBottom: 8 }}>
              More reviews
            </Meta>
            <Columns>
              {latest.slice(1, 4).map((r) => (
                <Column key={r.game}>
                  <Panel>
                    <div style={{ padding: 12 }}>
                      <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
                        <Image
                          src={pixelScene(r.sky, r.ground, r.accent)}
                          alt={`Pixel-art scene from ${r.game}`}
                          width={150}
                          height={100}
                        />
                      </div>
                      <a href="#" style={{ display: "block", textAlign: "center" }}>
                        <Text size="md" bold>
                          {r.game}
                        </Text>
                      </a>
                      <div style={{ display: "flex", justifyContent: "center", margin: "4px 0" }}>
                        <Rating value={r.score / 2} />
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <Meta as="div">
                          {r.platform} <Sep /> {r.date}
                        </Meta>
                      </div>
                      <div style={{ marginTop: 8, textAlign: "center" }}>
                        <Tag tone={r.score >= 7.5 ? "green" : r.score >= 6 ? "blue" : "red"}>
                          {verdict(r.score)} · {r.score.toFixed(1)}
                        </Tag>
                      </div>
                    </div>
                  </Panel>
                </Column>
              ))}
            </Columns>
          </SidebarLayout>
        </Main>
      </Container>

      <AppFooter>
        <div
          style={{
            padding: "8px 0",
            display: "flex",
            gap: 6,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <WebBadge tone="black">
            Get Flash
            <br />
            Player 9
          </WebBadge>
          <WebBadge tone="gray">
            Best at
            <br />
            1024×768
          </WebBadge>
          <WebBadge tone="blue">
            Press Start
            <br />
            to continue
          </WebBadge>
        </div>
        <p style={{ borderTop: "1px solid #d8d8d8", paddingTop: 10 }}>
          © 2026 Pixel Vault — a fictional review site for a design experiment
          <Sep />
          <a href="#">Review policy</a>
          <Sep />
          <a href="#">Forums</a>
          <Sep />
          scores are final, arguments are eternal
        </p>
      </AppFooter>
    </div>
  ),
};
