import type { Meta as SBMeta, StoryObj } from "@storybook/react-vite";
import {
  AppFrame,
  AppFrameBanner,
  AppFrameBody,
  AppFrameMenu,
  AppFrameMain,
  MenuLink,
  StatusBar,
  Brand,
  UserNav,
  Columns,
  Column,
  Panel,
  PanelHead,
  PanelFoot,
  Alert,
  StatStrip,
  Stat,
  ProgressBar,
  Table,
  TableWrap,
  THead,
  TBody,
  Tr,
  Th,
  Td,
  Badge,
  DangerLink,
  DataList,
  DataListRow,
  Button,
  Mono,
  Muted,
  Sep,
  Blink,
} from "../../src";

const meta = {
  title: "Example pages/Hosting panel",
  parameters: {
    docs: {
      description: {
        component:
          "A 2007-vintage hosting control panel in a frameset shell, built strictly from generic primitives — AppFrame + MenuLink chrome, Alert, StatStrip, ProgressBar quotas, a service-status Table with Badges, and a DataList of server facts. **Zero hosting-specific components.**",
      },
    },
  },
} satisfies SBMeta;

export default meta;
type Story = StoryObj<typeof meta>;

const mark = (
  <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
    <rect width="16" height="16" rx="3" fill="#4a4a4a" />
    <rect x="3" y="3.5" width="10" height="3" rx="1" fill="#7df05a" />
    <rect x="3" y="9.5" width="10" height="3" rx="1" fill="#c9c9c9" />
  </svg>
);

/** The control panel — a frameset shell around composed primitives. */
export const ControlPanel: Story = {
  name: "★ IronPanel — control panel",
  render: () => (
    <AppFrame>
      <AppFrameBanner>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Brand href="#" icon={mark}>
            IronPanel
          </Brand>
          <UserNav>
            <Mono>srv1.ironpanel.dev</Mono>
            <Sep />
            <a href="#">Docs</a>
            <Sep />
            <a href="#">Log out</a>
          </UserNav>
        </div>
      </AppFrameBanner>
      <AppFrameBody>
        <AppFrameMenu>
          <MenuLink active>Overview</MenuLink>
          <MenuLink>Domains</MenuLink>
          <MenuLink>Email</MenuLink>
          <MenuLink>Databases</MenuLink>
          <MenuLink>Files</MenuLink>
          <MenuLink>Backups</MenuLink>
          <MenuLink>Settings</MenuLink>
        </AppFrameMenu>
        <AppFrameMain>
          <Alert tone="down" role="alert">
            <strong>IMAP is down.</strong> The mail service stopped responding
            at 08:12 UTC — a restart has been queued. Webmail is unaffected.
          </Alert>

          <StatStrip>
            <Stat label="Disk used" value="62" unit="%" />
            <Stat label="Bandwidth" value="78" unit="%" />
            <Stat label="Accounts" value="14" />
            <Stat label="Uptime (30d)" value="99.98" unit="%" />
          </StatStrip>

          <Panel>
            <PanelHead title="Resource usage" note={<Muted>resets monthly</Muted>} />
            <div style={{ padding: 16, display: "grid", gap: 14 }}>
              <ProgressBar value={62} tone="green" label="Disk usage" meta="3.1 GB of 5 GB used" />
              <ProgressBar
                value={78}
                tone="blue"
                label="Bandwidth this month"
                meta="39 GB of 50 GB — 12 days left"
              />
            </div>
          </Panel>

          <Columns>
            <Column>
              <Panel>
                <PanelHead title="Service status" note={<Muted>5 of 6 nominal</Muted>} />
                <TableWrap>
                  <Table>
                    <caption className="oui-sr-only">Service status</caption>
                    <THead>
                      <Tr>
                        <Th>Service</Th>
                        <Th style={{ width: 76 }}>Status</Th>
                        <Th style={{ width: 60 }}>Port</Th>
                        <Th>Action</Th>
                      </Tr>
                    </THead>
                    <TBody>
                      {[
                        ["HTTPD", "up", ":80"],
                        ["SSHD", "up", ":22"],
                        ["MySQL", "up", ":3306"],
                        ["IMAP", "down", ":143"],
                        ["FTP", "up", ":21"],
                      ].map(([service, status, port]) => (
                        <Tr key={service} tone={status === "down" ? "down" : undefined}>
                          <Td>
                            <Mono>{service}</Mono>
                          </Td>
                          <Td>
                            <Badge tone={status === "up" ? "up" : "down"}>
                              {status === "up" ? "Up" : "Down"}
                            </Badge>
                          </Td>
                          <Td>
                            <Mono>{port}</Mono>
                          </Td>
                          <Td>
                            {status === "down" ? (
                              <a href="#">Start</a>
                            ) : (
                              <DangerLink href="#">Restart</DangerLink>
                            )}
                          </Td>
                        </Tr>
                      ))}
                    </TBody>
                  </Table>
                </TableWrap>
                <PanelFoot>
                  Status checked every 60 seconds · <Muted>IMAP restart queued 08:14 UTC.</Muted>
                </PanelFoot>
              </Panel>
            </Column>
            <Column>
              <Panel>
                <PanelHead title="Quick actions" />
                <div style={{ padding: 16, display: "grid", gap: 8, justifyItems: "start" }}>
                  <Button href="#">Restart Apache</Button>
                  <Button href="#">Check mail queue</Button>
                  <Button href="#">Run backup now</Button>
                  <Button variant="danger" href="#">
                    Reboot server
                  </Button>
                </div>
                <PanelFoot>
                  Reboot takes 90 seconds and a small prayer.
                </PanelFoot>
              </Panel>
              <Panel>
                <PanelHead title="Server info" />
                <DataList>
                  <DataListRow label="Hostname">
                    <Mono>srv1.ironpanel.dev</Mono>
                  </DataListRow>
                  <DataListRow label="IP">
                    <Mono>203.0.113.7</Mono>
                  </DataListRow>
                  <DataListRow label="OS">Debian 4.0 (etch)</DataListRow>
                  <DataListRow label="Kernel">
                    <Mono>2.6.18-6-686</Mono>
                  </DataListRow>
                  <DataListRow label="Apache">
                    <Mono>2.2.3</Mono>
                  </DataListRow>
                  <DataListRow label="MySQL">
                    <Mono>5.0.45</Mono>
                  </DataListRow>
                </DataList>
              </Panel>
            </Column>
          </Columns>
        </AppFrameMain>
      </AppFrameBody>
      <StatusBar>
        Server time 09:41 UTC
        <Sep /> load average 0.42
        <Sep /> 5 of 6 services nominal
        <Sep /> <Blink interval={1.2}>●</Blink> monitoring active
      </StatusBar>
    </AppFrame>
  ),
};
