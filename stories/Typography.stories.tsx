import type { Meta as SBMeta, StoryObj } from "@storybook/react-vite";
import {
  Heading,
  Title,
  Text,
  Label,
  Figure,
  Meta,
  Mono,
  Panel,
  PanelHead,
  Sep,
} from "../src";

const meta = {
  title: "Primitives/Typography",
  parameters: {
    docs: {
      description: {
        component:
          "The era's whole type scale, expressed once as primitives and CSS tokens (`--oui-fs-*`). Every text-bearing component in the library renders its type through these. Size classes set font-size only — line-height and color keep coming from the surrounding component, exactly like the era's CSS.",
      },
    },
  },
} satisfies SBMeta;

export default meta;
type Story = StoryObj<typeof meta>;

function Row({
  name,
  size,
  sample,
}: {
  name: string;
  size: string;
  sample: React.ReactNode;
}) {
  return (
    <tr>
      <td style={{ padding: "8px 10px", borderBottom: "1px solid #e6e6e6", whiteSpace: "nowrap" }}>
        <Mono>{name}</Mono>
      </td>
      <td style={{ padding: "8px 10px", borderBottom: "1px solid #e6e6e6", whiteSpace: "nowrap" }}>
        <Mono>{size}</Mono>
      </td>
      <td style={{ padding: "8px 10px", borderBottom: "1px solid #e6e6e6" }}>{sample}</td>
    </tr>
  );
}

export const Scale: Story = {
  name: "The seven sizes",
  render: () => (
    <div style={{ maxWidth: 860 }}>
      <Panel>
        <PanelHead title="Type scale — 2008–2012" note={<Meta>seven sizes, two weights, no exceptions</Meta>} />
        <table className="oui-table" style={{ minWidth: 0 }}>
          <thead>
            <tr>
              <th scope="col" style={{ width: 90 }}>Token</th>
              <th scope="col" style={{ width: 70 }}>Size</th>
              <th scope="col">Sample</th>
            </tr>
          </thead>
          <tbody>
            <Row name="--oui-fs-2xl" size="20px" sample={<Heading>Quarterly summary</Heading>} />
            <Row name="--oui-fs-xl" size="17px" sample={<Figure>12,480</Figure>} />
            <Row name="--oui-fs-lg" size="15px" sample={<Text size="lg" bold>Acme, Inc.</Text>} />
            <Row name="--oui-fs-md" size="13px" sample={<Text size="md">Body copy — the default. Everything reads at 13px.</Text>} />
            <Row name="--oui-fs-sm" size="12px" sample={<Text size="sm" bold>Dense tables, labels, notices</Text>} />
            <Row name="--oui-fs-xs" size="11px" sample={<Meta>Meta, hints and mono text live here.</Meta>} />
            <Row name="--oui-fs-2xs" size="10px" sample={<Label>Uptime · 30 days</Label>} />
          </tbody>
        </table>
      </Panel>
    </div>
  ),
};

export const Variants: Story = {
  name: "Bold and muted variants",
  render: () => (
    <div style={{ maxWidth: 720, display: "grid", gap: 8 }}>
      <Text size="md">Regular body text.</Text>
      <Text size="md" bold>Bold body text.</Text>
      <Text size="md" muted>Muted body text.</Text>
      <Text size="md" bold muted>Muted bold — rare, but legal.</Text>
      <div>
        <Text size="sm">12px next to </Text>
        <Sep />
        <Mono>mono-11px</Mono>
        <Sep />
        <Text size="md" bold>13px bold</Text>
      </div>
    </div>
  ),
};
