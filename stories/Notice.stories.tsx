import type { Meta, StoryObj } from "@storybook/react-vite";
import { Notice, NoticeOk, NoticeDown } from "../src/components/Notice";
import { Alert } from "../src/components/Alert";
import { Sep } from "../src/components/typography";

const meta = {
  title: "Feedback/Notice and Alert",
  component: Notice,
} satisfies Meta<typeof Notice>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FlashNotice: Story = {
  name: "Notice (flash strip)",
  render: () => (
    <div style={{ maxWidth: 960 }}>
      <Notice>
        <strong>12 items</strong>
        <Sep />
        <NoticeOk>8 published</NoticeOk>
        <Sep />
        <NoticeDown>3 overdue</NoticeDown>
        <Sep />
        last sync 09:41 UTC
      </Notice>
    </div>
  ),
};

export const AlertDown: Story = {
  name: "Alert · down",
  render: () => (
    <div style={{ maxWidth: 960 }}>
      <Alert tone="down" role="alert">
        <strong>Export failed.</strong> The November report didn't finish — exit
        code 1 after 4 minutes. Retry it from the Actions menu, or{" "}
        <a href="#">view the logs</a>.
      </Alert>
    </div>
  ),
};

export const AlertUp: Story = {
  name: "Alert · up",
  render: () => (
    <div style={{ maxWidth: 960 }}>
      <Alert tone="up">
        <strong>Backup completed.</strong> 1.2 GB stored overnight — the archive
        is verified and available for 90 days.
      </Alert>
    </div>
  ),
};

export const AlertInfo: Story = {
  name: "Alert · info",
  render: () => (
    <div style={{ maxWidth: 960 }}>
      <Alert tone="info">
        <strong>Scheduled maintenance.</strong> The service will be read-only on
        Sunday between 02:00 and 04:00 UTC.
      </Alert>
    </div>
  ),
};
