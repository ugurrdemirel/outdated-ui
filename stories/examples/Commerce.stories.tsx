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
  Toolbar,
  Notice,
  Promo,
  Image,
  Rating,
  Table,
  TableWrap,
  THead,
  TBody,
  TFoot,
  Tr,
  Th,
  Td,
  Pagination,
  Form,
  Field,
  CheckboxField,
  Select,
  FormActions,
  Button,
  Tag,
  Text,
  Meta,
  Muted,
  Mono,
  Sep,
  WebBadge,
  AppFooter,
} from "../../src";

const meta = {
  title: "Example pages/Commerce",
  parameters: {
    docs: {
      description: {
        component:
          "An early-web storefront built strictly from generic primitives — Chrome with a cart in the user nav, Notice, Promo, SidebarLayout as a filter rail, product cards composed from Image + Rating + Text + Button (the old price is a native `<del>`), Table with a bestseller summary and Pagination. **Zero commerce-specific components.**",
      },
    },
  },
} satisfies SBMeta;

export default meta;
type Story = StoryObj<typeof meta>;

const mark = (
  <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
    <defs>
      <linearGradient id="cs-mark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e8a33d" />
        <stop offset="1" stopColor="#b57a1e" />
      </linearGradient>
    </defs>
    <rect width="16" height="16" rx="3" fill="url(#cs-mark)" />
    <path d="M5 6.5 8 3.5l3 3M6.5 9h3l-1.2 3.5" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const productShot = (body: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="140" height="100" viewBox="0 0 140 100"><rect width="140" height="100" fill="#f7f7f7"/><rect x="35" y="12" width="70" height="76" rx="6" fill="${body}" stroke="rgba(0,0,0,.25)"/><rect x="45" y="24" width="50" height="34" rx="3" fill="#eef5fd" stroke="rgba(0,0,0,.2)"/><path d="M50 50 60 42 70 46 80 34 90 40" fill="none" stroke="#5f96dc" stroke-width="2"/><rect x="45" y="66" width="50" height="12" rx="3" fill="rgba(255,255,255,.4)"/><circle cx="70" cy="82" r="3.5" fill="rgba(0,0,0,.35)"/><rect x="20" y="90" width="100" height="4" rx="1" fill="rgba(0,0,0,.12)"/></svg>`,
  )}`;

const products: { name: string; price: string; was?: string; rating: number; count: number; color: string; tag?: string }[] = [
  { name: "Pocket Brass Radio", price: "$24.90", was: "$32.00", rating: 4, count: 41, color: "#b08d57", tag: "save 22%" },
  { name: "Toast-Dial Desk Clock", price: "$18.50", rating: 5, count: 96, color: "#c0574f" },
  { name: "Mechanical Weather Frog", price: "$9.99", rating: 3, count: 12, color: "#6f9e4b" },
  { name: "Rubber-Pad Calculator XL", price: "$34.00", rating: 4, count: 58, color: "#8a8a8a" },
  { name: "LED Courtesy Lantern", price: "$41.25", was: "$49.00", rating: 4, count: 73, color: "#4f8fa8", tag: "save 16%" },
  { name: "Carbon-Fiber Letter Opener", price: "$12.40", rating: 2, count: 5, color: "#d99a2b" },
];

function Header() {
  return (
    <Chrome>
      <ChromeTop>
        <Brand href="#" icon={mark}>
          OddObject
        </Brand>
        <UserNav>
          <Mono>Cart: 3 items · $84.50</Mono>
          <Sep />
          <a href="#">Checkout</a>
          <Sep />
          <a href="#">Sign in</a>
        </UserNav>
      </ChromeTop>
      <Tabs>
        <Tab href="#" active>
          All products
        </Tab>
        <Tab href="#">Electronics</Tab>
        <Tab href="#">Home</Tab>
        <Tab href="#">Books</Tab>
        <Tab href="#">Sale</Tab>
      </Tabs>
    </Chrome>
  );
}

function FilterRail() {
  return (
    <>
      <Panel>
        <PanelHead title="Narrow by" />
        <Form action="#" method="get">
          <Field label="Price" htmlFor="cs-price">
            <Select id="cs-price" name="price" defaultValue="any">
              <option value="any">Any</option>
              <option>Under $25</option>
              <option>$25–$50</option>
              <option>Over $50</option>
            </Select>
          </Field>
          <CheckboxField id="cs-instock" name="instock" label="In stock only" defaultChecked />
          <CheckboxField id="cs-ship" name="ship" label="Free shipping" />
          <FormActions>
            <Button type="submit" block>
              Apply filters
            </Button>
          </FormActions>
        </Form>
      </Panel>

      <Panel>
        <PanelHead title="Our promises" />
        <div style={{ padding: 16, display: "flex", flexWrap: "wrap", gap: 6 }}>
          <WebBadge tone="green">
            Money-back
            <br />
            guarantee
          </WebBadge>
          <WebBadge tone="gray">
            SSL
            <br />
            secured
          </WebBadge>
          <WebBadge tone="blue">
            Ships
            <br />
            worldwide
          </WebBadge>
        </div>
        <PanelFoot>Badges are CSS. The guarantee is real-ish.</PanelFoot>
      </Panel>
    </>
  );
}

function ProductCard({ name, price, was, rating, count, color, tag }: (typeof products)[number]) {
  return (
    <Panel>
      <div style={{ padding: 12 }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
          <Image src={productShot(color)} alt={name} width={140} height={100} />
        </div>
        <a href="#" style={{ display: "block", textAlign: "center" }}>
          <Text size="md" bold>
            {name}
          </Text>
        </a>
        <div style={{ display: "flex", justifyContent: "center", margin: "4px 0" }}>
          <Rating value={rating} count={count} />
        </div>
        <div style={{ textAlign: "center" }}>
          <Text size="lg" bold>
            {price}
          </Text>{" "}
          {was ? (
            <>
              <del>
                <Muted>{was}</Muted>
              </del>{" "}
            </>
          ) : null}
          {tag ? <Tag tone="red">{tag}</Tag> : null}
        </div>
        <div style={{ marginTop: 8 }}>
          <Button variant="primary" block>
            Add to cart
          </Button>
        </div>
      </div>
    </Panel>
  );
}

/** The storefront — composed only from generic primitives. */
export const Storefront: Story = {
  name: "★ OddObject — storefront",
  render: () => (
    <div>
      <Header />
      <Container>
        <Main>
          <Notice>
            Free shipping on orders over $50 — you're <strong>$15.50</strong>{" "}
            away. <a href="#">Details</a>
          </Notice>

          <Promo
            title="The Winter Clearance."
            actions={
              <Button variant="primary" href="#">
                Shop the sale
              </Button>
            }
          >
            Up to 40% off objects whose purpose you will invent later. While
            our famously small warehouse lasts.
          </Promo>

          <SidebarLayout width={220} side="left" sidebar={<FilterRail />}>
            <Toolbar
              actions={
                <>
                  <Muted>128 products</Muted>
                </>
              }
            >
              <label htmlFor="cs-sort">Sort by:</label>
              <select id="cs-sort" className="oui-select" defaultValue="popularity">
                <option value="popularity">Popularity</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="rating">Rating</option>
              </select>
            </Toolbar>

            <Columns>
              <Column>
                <ProductCard {...products[0]} />
              </Column>
              <Column>
                <ProductCard {...products[1]} />
              </Column>
              <Column>
                <ProductCard {...products[2]} />
              </Column>
            </Columns>

            <Columns>
              <Column>
                <ProductCard {...products[3]} />
              </Column>
              <Column>
                <ProductCard {...products[4]} />
              </Column>
              <Column>
                <ProductCard {...products[5]} />
              </Column>
            </Columns>

            <Rule />

            <Panel>
              <PanelHead title="Bestsellers this week" note={<Meta>updated nightly</Meta>} />
              <TableWrap>
                <Table striped>
                  <caption className="oui-sr-only">Bestsellers this week</caption>
                  <THead>
                    <Tr>
                      <Th style={{ width: 36 }}>#</Th>
                      <Th>Product</Th>
                      <Th style={{ width: 120 }}>Rating</Th>
                      <Th style={{ width: 80 }}>Price</Th>
                    </Tr>
                  </THead>
                  <TBody>
                    {products.slice(0, 5).map((p, i) => (
                      <Tr key={p.name}>
                        <Td>
                          <Mono>{i + 1}</Mono>
                        </Td>
                        <Td>
                          <a href="#">
                            <Text size="md" bold>
                              {p.name}
                            </Text>
                          </a>
                        </Td>
                        <Td>
                          <Rating value={p.rating} count={p.count} />
                        </Td>
                        <Td>
                          <strong>{p.price}</strong>
                        </Td>
                      </Tr>
                    ))}
                  </TBody>
                  <TFoot>
                    <Tr>
                      <Td colSpan={4}>
                        Ranked by units sold, counted nightly from the till —
                        literally, the till.
                      </Td>
                    </Tr>
                  </TFoot>
                </Table>
              </TableWrap>
              <div style={{ padding: "7px 12px", borderTop: "1px solid #e3e3e3", background: "#fafafa" }}>
                <Pagination page={1} pageCount={7} summary="1–5 of 128" href={(p) => `?page=${p}`} />
              </div>
            </Panel>
          </SidebarLayout>
        </Main>
      </Container>

      <AppFooter>
        © 2026 OddObject — a fictional shop for a design experiment
        <Sep />
        <a href="#">Shipping</a>
        <Sep />
        <a href="#">Returns</a>
        <Sep />
        <a href="#">Contact</a>
        <Sep />
        every product photographed in 8-bit, on the same gray backdrop
      </AppFooter>
    </div>
  ),
};
