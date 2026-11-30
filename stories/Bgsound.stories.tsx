import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bgsound, Panel, PanelHead, PanelFoot, Mono, Text, Muted, Sep } from "../src";

/** A tiny 8-bit "era melody" synthesized into a WAV data URI — no .mid assets, as tradition demands. */
function makeEraWav(): string {
  const rate = 8000;
  const melody: [number, number][] = [
    [392, 0.25], [440, 0.25], [494, 0.25], [523, 0.4],
    [494, 0.25], [440, 0.25], [392, 0.5],
  ];
  const samples: number[] = [];
  for (const [freq, dur] of melody) {
    const n = Math.floor(rate * dur);
    for (let i = 0; i < n; i++) {
      const env = Math.min(1, (n - i) / (rate * 0.06), i / (rate * 0.01));
      samples.push(Math.round(128 + 55 * env * Math.sin(2 * Math.PI * freq * (i / rate))));
    }
  }
  const dataSize = samples.length;
  const buf = new ArrayBuffer(44 + dataSize);
  const v = new DataView(buf);
  const str = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i));
  };
  str(0, "RIFF");
  v.setUint32(4, 36 + dataSize, true);
  str(8, "WAVE");
  str(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, rate, true);
  v.setUint32(28, rate, true);
  v.setUint16(32, 1, true);
  v.setUint16(34, 8, true);
  str(36, "data");
  v.setUint32(40, dataSize, true);
  samples.forEach((s, i) => v.setUint8(44 + i, s));
  let bin = "";
  new Uint8Array(buf).forEach((b) => (bin += String.fromCharCode(b)));
  return "data:audio/wav;base64," + btoa(bin);
}

const ERA_WAV = makeEraWav();

const meta = {
  title: "Novelty/Bgsound",
  component: Bgsound,
  parameters: {
    docs: {
      description: {
        component:
          "The invisible `<bgsound src=\"canyon.mid\" loop=\"infinite\">`, reborn as the library's second `\"use client\"` component. On mount it attempts autoplay; 2026 browsers block that until a human clicks, so with `showBadge` you get one small corner button. The story's audio is an 8-bit melody synthesized into a WAV data URI at load time.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CanyonWav: Story = {
  name: "canyon.wav (autoplay attempt)",
  args: { src: ERA_WAV, title: "canyon.wav", volume: 0.4 },
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <PanelHead title="This page has background music" />
        <div style={{ padding: 16, display: "grid", gap: 8 }}>
          <Text size="md">
            On load, the audio tries to start — just like 1999.
          </Text>
          <Text size="sm" muted>
            2026 browsers refuse until a human clicks, so the badge in the
            bottom-right corner is the one button the era never needed. Press
            it and enjoy four notes of G-major nostalgia, forever looping.
          </Text>
        </div>
        <PanelFoot>
          src: <Mono>data:audio/wav · 8kHz · 8-bit mono</Mono> <Sep /> synthesized
          in the story file, <Muted>as tradition demands</Muted>
        </PanelFoot>
      </Panel>
      <Bgsound src={ERA_WAV} title="canyon.wav" volume={0.4} />
    </div>
  ),
};

export const Invisible: Story = {
  name: "Invisible (showBadge off — the true era experience)",
  args: { src: ERA_WAV, showBadge: false, volume: 0.4 },
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Panel>
        <PanelHead title="What you get with showBadge={false}" />
        <div style={{ padding: 16 }}>
          <Text size="md">Nothing. Exactly like the original tag.</Text>
          <p className="oui-hint">
            <Muted>
              Autoplay is attempted on mount; without a prior user gesture the
              browser silently refuses it — which, honestly, is the most
              historically accurate behavior of all.
            </Muted>
          </p>
        </div>
      </Panel>
      <Bgsound src={ERA_WAV} showBadge={false} volume={0.4} />
    </div>
  ),
};
