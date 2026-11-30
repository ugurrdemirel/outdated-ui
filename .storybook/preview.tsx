import type { Preview } from "@storybook/react-vite";
import "../src/styles/global.css";
import "./preview.css";

const preview: Preview = {
  parameters: {
    layout: "padded",
    backgrounds: {
      default: "page",
      values: [{ name: "page", value: "#f5f5f5" }],
    },
    docs: {
      codePanel: true,
    },
  },
  decorators: [
    // Every story renders inside the design-system root so the base
    // reset (typography, links, box-sizing) is always in effect.
    (Story) => (
      <div className="oui-root">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
};

export default preview;
