# outdated-ui

[![Storybook](https://img.shields.io/badge/storybook-ugurrdemirel.github.io%2Foutdated--ui-ff4785)](https://ugurrdemirel.github.io/outdated-ui/)
[![npm](https://img.shields.io/npm/v/@ugurdemirel/outdated-ui)](https://www.npmjs.com/package/@ugurdemirel/outdated-ui)

A React UI library that is **deliberately stuck in 2008–2012**. The good old
web: 1px borders, subtle two-stop gradients, dense tables, a fixed 960px
column, yellow flash notices and beveled buttons. Basecamp Classic energy,
old-GitHub manners, cPanel tab tricks.

| | |
| --- | --- |
| ![Finance portal homepage](docs/screenshots/finance-site.jpg) | ![News portal homepage](docs/screenshots/news-portal.jpg) |
| *Finance portal* | *News portal* |
| ![Commerce storefront](docs/screenshots/commerce.jpg) | ![Game review site](docs/screenshots/game-review-site.jpg) |
| *E-commerce storefront* | *Game review site* |
| ![Analytics dashboard](docs/screenshots/analytics-dashboard.jpg) | ![Hosting control panel](docs/screenshots/hosting-panel.jpg) |
| *Analytics dashboard* | *Hosting control panel (frameset shell)* |

Every screenshot above is a **Storybook story** in
[`stories/examples/`](./stories/examples) and is composed **only** from the
primitives in this repo — no domain-specific components anywhere.
(Dashboards scroll internally; the hosting panel shows its frameset chrome.)

The design reference lives in [`example/`](./example) — a static HTML/CSS
experiment that documents the period style. The library itself is
product-agnostic: only primitives, no app, no story.

## Install

```sh
npm install @ugurdemirel/outdated-ui
# peers: react >=18, react-dom >=18
```

```tsx
import { Panel, Button } from "@ugurdemirel/outdated-ui";
import "@ugurdemirel/outdated-ui/styles.css";
```

## Principles

- **Server Components first.** The library is hook-free by default and
  renders on the server as-is. The few `"use client"` components are exactly
  the ones that need a browser: a cursor (`SparkleCursor`), a melody
  (`Bgsound`) and the three pranks (`NoRightClick`, `WelcomePopup`,
  `StatusScript`). Everything else — and every *useful* component — renders
  on the server. Interactivity beyond that (toggles, controlled inputs)
  belongs to *your* client components — see the `Forms/Form` story for the
  pattern.
- **Plain CSS, one file.** No CSS-in-JS (it would cost you streaming), no
  runtime, no external assets. Import the stylesheet once and forget it:

  ```ts
  import "outdated-ui/styles.css";
  ```

- **Token-based.** All colors live in CSS custom properties (`--oui-*`) on
  `:root`, and so does the type scale (`--oui-fs-2xs` … `--oui-fs-2xl`). Re-theme
  at your own risk — the theme is "2008" and it is not broken.
- **Typography is a primitive.** The era's whole scale is seven sizes
  (10/11/12/13/15/17/20px) and two weights, expressed once in
  `Text` / `Heading` / `Title` / `Label` / `Meta` / `Figure`. Every
  text-bearing component renders its type through them; size classes set
  font-size only, so line-height and color keep coming from the surrounding
  component — exactly like the era's CSS.
- **`oui-` prefixed classes.** Boring, predictable, era-authentic.
- **Native elements where the era was native.** Sorting is a link, pagination
  is links, checkboxes are checkboxes. `title` tooltips are tooltips.

## Usage

```tsx
import {
  Chrome, ChromeTop, Brand, UserNav, Tabs, Tab,
  Container, Main, PageHead, Panel, Toolbar, TableWrap,
  Table, THead, TBody, Tr, Th, ThSort, Td,
  Badge, Button, Notice, Pagination, Sep, Mono, AppFooter,
} from "@ugurdemirel/outdated-ui";
import "@ugurdemirel/outdated-ui/styles.css";

export default function Invoices() {
  return (
    <div className="oui-root">
      <Chrome>
        <ChromeTop>
          <Brand href="/" icon={<Mark />}>Acme, Inc.</Brand>
          <UserNav>ugur@acme.dev <Sep /> <a href="/logout">Log out</a></UserNav>
        </ChromeTop>
        <Tabs>
          <Tab href="/" active>Overview</Tab>
          <Tab href="/reports">Reports</Tab>
        </Tabs>
      </Chrome>

      <Container>
        <Main>
          <PageHead title="Invoices" actions={<Button variant="primary" href="/new">+ New invoice</Button>} />
          <Notice><strong>174 invoices</strong><Sep />$8,135.00 outstanding</Notice>

          <Panel>
            <TableWrap>
              <Table striped>
                <THead>
                  <Tr>
                    <ThSort label="Client" href="?sort=client" active direction="asc" />
                    <Th>Status</Th>
                  </Tr>
                </THead>
                <TBody>
                  {rows.map((r) => (
                    <Tr key={r.id} tone={r.overdue ? "down" : undefined}>
                      <Td>{r.client}</Td>
                      <Td><Badge tone={r.overdue ? "down" : "up"}>{r.overdue ? "Overdue" : "Paid"}</Badge></Td>
                    </Tr>
                  ))}
                </TBody>
              </Table>
            </TableWrap>
          </Panel>
          <Pagination page={2} pageCount={9} href={(p) => `?page=${p}`} />
        </Main>
      </Container>

      <AppFooter>© 2026 Acme, Inc.</AppFooter>
    </div>
  );
}
```

In a React Server Components app, the entire page above is a Server
Component. Only the interactive bits need the client boundary:

```tsx
"use client";
import { useState } from "react";
import { Field, TextInput, TextArea } from "@ugurdemirel/outdated-ui";

export function AdvancedOptions() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <input type="checkbox" checked={open} onChange={(e) => setOpen(e.target.checked)} />
      {open && <Field label="Notes" htmlFor="notes"><TextArea id="notes" wide /></Field>}
    </>
  );
}
```

## Primitives

| Group | Components |
| --- | --- |
| Layout | `Container`, `Main`, `Chrome`, `ChromeTop`, `Brand`, `UserNav`, `Tabs`, `Tab`, `PageHead`, `Breadcrumb`, `AppFooter`, `AppFrame` (banner / menu / main / status bar), `MenuLink`, `StatusBar`, `Columns` / `Column`, `SidebarLayout`, `Rule` |
| Content | `Promo`, `Media`, `Quote`, `Image` (framed, with caption), `AdSlot` (the era's empty ad box) |
| Surfaces | `Panel`, `PanelHead`, `PanelFoot` |
| Data | `Table` (with `striped`), `THead`, `TBody`, `TFoot`, `Tr` (with `tone="down"`), `Th`, `ThSort`, `Td`, `TableWrap`, `NameLink`, `DangerLink`, `StatStrip`, `Stat`, `DataList`, `DataListRow`, `List`, `ListItem`, `BarChart`, `ChartLegend`, `Rating` |
| Feedback | `Notice`, `NoticeOk`, `NoticeDown`, `Alert` (down / up / info), `Badge` (up / down / paused / draft / public), `Tag`, `EmptyState`, `ProgressBar` |
| Forms | `Form`, `Field` (with `required`), `FieldRow`, `CheckboxField`, `RadioField`, `TextInput`, `TextArea`, `Select`, `FormActions`, `Toolbar`, `SearchInput`, `Pagination`, `Steps`, `Step`, `LoginCard` |
| Identity | `Avatar` (initials or `src`, 3 sizes), `Badge`, `Tag` |
| Novelty | `Marquee` (left / right, duration, pauseOnHover), `NewsTicker`, `Blink`, `VisitorCounter` (LED odometer), `SparkleCursor`, `Bgsound`, `WebBadge` (88×31, pixel corners), `NoRightClick`, `WelcomePopup`, `StatusScript` |
| Text | `Text` (7 sizes × bold/italic/muted), `Heading`, `Title`, `Label`, `Figure`, `Meta`, `Mono`, `Muted`, `Sep`, `CodeBlock`, `SrOnly` |
| Actions | `Button` (default / primary / danger, `<button>` or `<a>`) |

Notable era behaviors:

- **Merged tabs** — the active tab paints over the chrome's bottom rule and
  continues into the page background (the cPanel/phpBB trick).
- **`Tr tone="down"`** — failing rows keep a faint red tint; badges pair a dot
  with a label so status is never color alone.
- **`Pagination`** — current page is a beveled block, gaps render as `…`,
  prev/next degrade to gray text at the edges.
- **`ThSort`** — a plain `<a>`; sorting was a GET parameter, not JavaScript.
- **`BarChart`** — pure CSS bars with dashed gridlines, outlined regions and
  native `title` tooltips. No chart library now or ever.
- **`Marquee` / `NewsTicker` / `Blink`** — the house rule said "no animation
  except hover changes"; the era also had `<marquee>` and `<blink>`. History
  wins. Pure CSS keyframes (still Server Components), with one concession to
  2026: motion is disabled under `prefers-reduced-motion`.

## Storybook

```sh
npm install
nvm use   # .nvmrc pins Node 22 for Storybook 10
npm run storybook
```

The published playground lives at
[ugurrdemirel.github.io/outdated-ui](https://ugurrdemirel.github.io/outdated-ui/)
— rebuilt on every push to `main` by `.github/workflows/storybook.yml`.

## Releasing to npm

`.github/workflows/publish.yml` manages releases the calm way:

1. Any change merged to `main` opens a **release PR** that bumps the patch
   version (`chore: release @ugurdemirel/outdated-ui@x.y.z`).
2. Squash-merging that PR publishes the new version to npm with **trusted
   publishing** (no npm token stored in CI).

First publish of a new package must be run manually once
(`npm login && npm publish`), then link the repo on npmjs.com under
*Package Settings → Trusted Publisher* (`ugurrdemirel/outdated-ui`,
workflow `publish.yml`). The release PR flow needs a `RELEASE_PAT` secret
(classic PAT with `repo` scope) so the bot can open and auto-merge the PR.

The **Example pages** stories (`stories/examples/`) prove the set against
full sites, each built with **zero domain-specific components**:
a finance portal, a news portal, an e-commerce storefront, a game review
site, an analytics dashboard, a hosting control panel (in the frameset shell)
and a webmail inbox — the screenshots at the top of this file are those
stories. The **Pages/Patterns** stories compose the primitives into
dashboard pages: an admin index (notice + stat strip + toolbar + sortable
zebra table + pagination), a settings page (data list + form + danger zone),
a wizard, and a team page.

## Design tokens

See [`example/DESIGN-NOTES.md`](./example/DESIGN-NOTES.md) for the full
period-correct rationale. Highlights: 13px/1.45 Helvetica body on a
seven-size type scale, 12px dense tables, 3–4px radii, 1px borders
everywhere, shadows capped at 2px blur, and a yellow flash-notice strip.
