import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../stories/**/*.stories.@(ts|tsx|mdx)"],
  addons: ["@storybook/addon-docs"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  docs: {
    defaultName: "Docs",
  },
  viteFinal: (config) => {
    // When deploying to GitHub Pages the site lives under /outdated-ui/ —
    // the workflow sets SB_BASE. Local dev stays at the root.
    if (process.env.SB_BASE) {
      config.base = process.env.SB_BASE;
    }
    return config;
  },
};

export default config;
