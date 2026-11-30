import type { Meta, StoryObj, Decorator } from "@storybook/react-vite";
import { BarChart } from "../src/components/BarChart";
import type { BarChartBar } from "../src/components/BarChart";
import { Panel, PanelHead, PanelFoot } from "../src/components/Panel";
import { ChartLegend } from "../src/components/BarChart";
import { Muted } from "../src/components/typography";

const meta = {
  title: "Data/BarChart",
  component: BarChart,
} satisfies Meta<typeof BarChart>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 30 hourly bars: build jobs per hour, with failed and empty hours. */
const buildBars: BarChartBar[] = [
  { value: 12, title: "Mon 04:00 · 12 jobs" },
  { value: 15, title: "Mon 05:00 · 15 jobs" },
  { value: 22, title: "Mon 06:00 · 22 jobs" },
  { value: 28, title: "Mon 07:00 · 28 jobs" },
  { value: 31, title: "Mon 08:00 · 31 jobs" },
  { value: 27, title: "Mon 09:00 · 27 jobs" },
  { value: 33, title: "Mon 10:00 · 33 jobs" },
  { value: 38, title: "Mon 11:00 · 38 jobs" },
  { value: 36, state: "fail", title: "Mon 12:00 · 5 of 41 failed" },
  { value: 40, state: "fail", title: "Mon 13:00 · 9 of 49 failed" },
  { value: 6, state: "nodata", title: "Mon 14:00 · queue offline" },
  { value: 34, state: "fail", title: "Mon 15:00 · 4 of 38 failed" },
  { value: 29, title: "Mon 16:00 · 29 jobs" },
  { value: 18, title: "Mon 17:00 · 18 jobs" },
  { value: 11, title: "Mon 18:00 · 11 jobs" },
  { value: 9, title: "Mon 19:00 · 9 jobs" },
  { value: 7, title: "Mon 20:00 · 7 jobs" },
  { value: 5, title: "Mon 21:00 · 5 jobs" },
  { value: 4, title: "Mon 22:00 · 4 jobs" },
  { value: 3, title: "Mon 23:00 · 3 jobs" },
  { value: 6, title: "Tue 00:00 · 6 jobs" },
  { value: 9, title: "Tue 01:00 · 9 jobs" },
  { value: 13, title: "Tue 02:00 · 13 jobs" },
  { value: 17, title: "Tue 03:00 · 17 jobs" },
  { value: 24, title: "Tue 04:00 · 24 jobs" },
  { value: 30, title: "Tue 05:00 · 30 jobs" },
  { value: 35, title: "Tue 06:00 · 35 jobs" },
  { value: 37, state: "fail", title: "Tue 07:00 · 7 of 44 failed" },
  { value: 32, state: "fail", title: "Tue 08:00 · 3 of 35 failed" },
  { value: 26, title: "Tue 09:00 · 26 jobs" },
];

const withChartPanel: Decorator = (Story) => (
  <div style={{ maxWidth: 960 }}>
    <Panel>
      <PanelHead
        title="Build jobs — last 30 hours"
        note={
          <ChartLegend
            items={[
              { state: "ok", label: "Succeeded" },
              { state: "fail", label: "Failed" },
            ]}
          />
        }
      />
      <Story />
      <PanelFoot>
        One bar per hour, counted over all jobs in that hour · red bars mark
        hours with failed jobs, the thin bar at 14:00 is an hour with no queue
        data · <Muted>the maintenance window began 14:00 UTC.</Muted>
      </PanelFoot>
    </Panel>
  </div>
);

export const HourlyBuilds: Story = {
  name: "Hourly build jobs",
  decorators: [withChartPanel],
  args: {
    bars: buildBars,
    max: 40,
    unit: "jobs",
    yTickCount: 5,
    regions: [
      { start: 0.367, width: 0.1, label: "maintenance · 14:00" },
    ],
    xLabels: ["Mon 04:00", "10:00", "16:00", "22:00", "Tue 04:00", "10:00"],
    "aria-label":
      "Bar chart of hourly build jobs for the last 30 hours. Failed hours are shown in red, including the maintenance window at 14:00 UTC.",
  },
};

export const AllStates: Story = {
  name: "Bar states",
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480 }}>
        <Panel>
          <PanelHead title="ok / fail / nodata" />
          <Story />
        </Panel>
      </div>
    ),
  ],
  args: {
    bars: [
      { value: 8, state: "ok", title: "ok" },
      { value: 16, state: "ok", title: "ok" },
      { value: 12, state: "nodata", title: "no data" },
      { value: 28, state: "fail", title: "fail" },
      { value: 20, state: "ok", title: "ok" },
      { value: 6, state: "fail", title: "fail" },
    ],
    max: 40,
    yTickCount: 5,
    xLabels: ["−6h", "−5h", "−4h", "−3h", "−2h", "now"],
  },
};
